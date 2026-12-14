import json
import re
from django.db import transaction
from django.utils.dateparse import parse_datetime
from django.core.exceptions import ValidationError
from . import models as m

DETAILS = {'setting':m.Setting, 'exam':m.Exam, 'event':m.StudyEvent,
           'favorite':m.Favorite, 'review':m.Review, 'progress':m.Progress,
           'view':m.SavedView, 'collection':m.Collection, 'achievement':m.Achievement,
           'last':None, 'draft':None}


def text(value, length=128):
    if not isinstance(value,str) or len(value)>length or '\x00' in value:
        raise ValidationError('invalid')
    return value


def number(value, maximum=2_147_483_647):
    if type(value) is not int or not 0 <= value <= maximum:
        raise ValidationError('invalid')
    return value


def date(value):
    if value is None:
        return None
    d = parse_datetime(text(value,40))
    if not d or d.tzinfo is None:
        raise ValidationError('invalid')
    return d


def project(record):
    kind, value = record.kind, record.value
    model = DETAILS[kind]
    if model:
        model.objects.filter(record=record).delete()
    if value is None:
        return
    if not isinstance(value, dict):
        raise ValidationError('invalid')
    if kind == 'setting':
        options = {'atlas4-language':('ru','ro','en','la'), 'theme10':('light','dark','auto'),
                   'body10':('m','f'), 'latin10':('yes','no')}
        if value['v'] not in options.get(record.key,()):
            raise ValidationError('invalid')
        model.objects.create(record=record,value=value['v'])
    elif kind == 'exam':
        total = number(value['total'],10000)
        rows = value['attempts']
        if not isinstance(rows,list) or len(rows)>total or not total:
            raise ValidationError('invalid')
        exam = model.objects.create(record=record,started=date(value.get('started')),completed=date(value['date']),
              scene=text(value.get('key','')),language=text(value.get('lang',''),8),mode=text(value.get('kind',''),32),
              score=number(value['score'],total),total=total,elapsed_ms=number(value.get('elapsed',0),10**12))
        for i,row in enumerate(rows):
            q = m.Question.objects.create(exam=exam,position=i,structure=text(row.get('concept') or row['id']),
                                         label=text(row.get('label',''),512))
            m.Answer.objects.create(question=q,correct=row['correct'] is True,skipped=row.get('skipped') is True,
                                    response=text(row.get('response') or row.get('selected') or '',512),
                                    elapsed_ms=number(row.get('ms',0),10**12))
    elif kind == 'view':
        s=value['state']
        model.objects.create(record=record,name=text(value['name'],100),camera=s['cam'],layers=s['layers'])
    elif kind == 'collection':
        collection=model.objects.create(record=record,name=text(value['name'],100))
        m.Membership.objects.bulk_create([m.Membership(collection=collection,structure=text(k)) for k in set(value['ids'])])
    elif kind == 'achievement':
        model.objects.create(record=record,code=text(value['code'],64))
    elif kind in ('progress','event','review','favorite'):
        params={'structure':text(value['id'])}
        if kind=='progress':
            params.update(visits=number(value['visits']))
        if kind=='review':
            params.update(due=date(value['due']),interval=number(value['interval']),ease=float(value['ease']))
        if kind=='event':
            params.update(elapsed_ms=number(value['ms']))
        model.objects.create(record=record,**params)
    elif kind == 'draft':
        if not isinstance(value.get('ids'),list) or not isinstance(value.get('test'),dict):
            raise ValidationError('invalid')
    elif kind == 'last' and not isinstance(value.get('cam'),dict):
        raise ValidationError('invalid')


@transaction.atomic
def synchronize(user,data):
    owner=m.Profile.objects.select_for_update().get(user=user)
    operations=data.get('ops',[])
    cursor=number(data.get('cursor',0),10**16)
    if not isinstance(operations,list) or len(operations)>200 or cursor>owner.revision:
        raise ValidationError('invalid')
    conflicts=[]
    for op in operations:
        kind,key=op['kind'],text(op['key'])
        if kind not in DETAILS or not re.fullmatch(r'[\w.:-]{1,128}',key) or key in ('__proto__','constructor','prototype'):
            raise ValidationError('invalid')
        old=m.Record.objects.filter(owner=owner,kind=kind,key=key).first()
        val=op['value']
        if old and old.value==val:
            continue
        if (old.revision if old else 0)!=op['revision'] or (old and old.value and kind=='exam' and val is not None):
            conflicts.append({'kind':kind,'key':key,'value':old.value if old else None,
                              'revision':old.revision if old else 0})
            continue
        if len(json.dumps(val,allow_nan=False))>1800000:
            raise ValidationError('too large')
        owner.revision+=1
        record=old or m.Record(owner=owner,kind=kind,key=key)
        record.value=val
        record.revision=owner.revision
        record.save()
        project(record)
    owner.save(update_fields=['revision'])
    rows=list(m.Record.objects.filter(owner=owner,revision__gt=cursor).order_by('revision')
              .values('kind','key','revision','value')[:200])
    end=rows[-1]['revision'] if rows else owner.revision
    return {'rows':rows,'conflicts':conflicts,'cursor':end,'more':end<owner.revision}
