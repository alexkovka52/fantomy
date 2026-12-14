import base64
import io
import json
import logging
from datetime import timedelta
from pathlib import Path

from PIL import Image, UnidentifiedImageError
from django.conf import settings
from django.contrib.auth import authenticate, login, logout, update_session_auth_hash
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from django.contrib.auth.tokens import default_token_generator
from django.core import signing
from django.core.exceptions import ValidationError
from django.core.mail import send_mail
from django.core.validators import validate_email
from django.db import transaction, connection, IntegrityError
from django.http import FileResponse, JsonResponse, Http404
from django.middleware.csrf import get_token
from django.utils.crypto import salted_hmac
from django.utils.timezone import now
from django.views.decorators.cache import never_cache
from django.views.decorators.http import require_http_methods
from .models import Profile, Limit
from .sync import synchronize, text

log=logging.getLogger(__name__)
ROOT=settings.BASE.parent


def fail(reason='invalid',code=400):
    return JsonResponse({'error':reason},status=code)


def csrf_failure(request,reason=''):
    return fail('csrf',403)


def health(request):
    with connection.cursor() as cursor:
        cursor.execute('SELECT 1')
    return JsonResponse({'ok':True})


def static_app(request,asset='index.html'):
    file=ROOT/asset
    if not file.is_file() or ROOT not in file.resolve().parents:
        raise Http404
    result=FileResponse(file.open('rb'))
    if asset=='manifest.webmanifest':
        result['Content-Type']='application/manifest+json'
    result['Cache-Control']='no-cache'
    result['Content-Security-Policy']=(
        "default-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; "
        "connect-src 'self' https://raw.githubusercontent.com; img-src 'self' data: blob:; "
        "script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; form-action 'self'")
    return result


@transaction.atomic
def limited(value,cap):
    # Shared counters across worker processes. Ignore untrusted forwarding headers.
    key=salted_hmac('auth-rate',value,algorithm='sha256').hexdigest()
    Limit.objects.filter(expires__lt=now()).delete()
    bucket,_=Limit.objects.select_for_update().get_or_create(key=key,defaults={'expires':now()+timedelta(minutes=10)})
    bucket.attempts+=1
    bucket.save(update_fields=['attempts'])
    return bucket.attempts>cap


def payload(request):
    user=request.user
    details=None
    if user.is_authenticated:
        p=user.profile
        details={'id':str(p.pk),'nick':p.nickname,'email':user.email,'joined':user.date_joined.isoformat(),
                 'avatar':base64.b64encode(bytes(p.avatar)).decode()}
    return JsonResponse({'user':details,'csrf':get_token(request)})


def avatar(data):
    if not data:
        return b''
    raw=base64.b64decode(text(data,1450000),validate=True)
    if len(raw)>1048576:
        raise ValidationError('image')
    with Image.open(io.BytesIO(raw),formats=['PNG','JPEG','WEBP']) as img:
        if img.width*img.height>8000000 or getattr(img,'n_frames',1)!=1:
            raise ValidationError('image')
        img.thumbnail((256,256))
        out=io.BytesIO()
        img.convert('RGB').save(out,'JPEG',quality=85)
    return out.getvalue()


def deliver(user,action,address,lang):
    signed=signing.dumps([action,user.pk,address,default_token_generator.make_token(user)],salt='fantomy-mail')
    link=settings.ORIGIN+'/#'+action+'='+signed
    title={'verify':['Подтвердите почту','Confirmă adresa','Verify email'],
           'change':['Подтвердите новую почту','Confirmă adresa nouă','Verify new email'],
           'reset':['Восстановление пароля','Resetarea parolei','Password reset']}[action][{'ru':0,'ro':1}.get(lang,2)]
    send_mail('Fantomy · '+title,title+'\n\n'+link+'\n\n30 min',None,[address])


@transaction.atomic
def redeem(data):
    action,uid,email,token=signing.loads(text(data['token'],1500),salt='fantomy-mail',max_age=settings.PASSWORD_RESET_TIMEOUT)
    user=User.objects.select_for_update().get(pk=uid)
    if data['action']!=action or not default_token_generator.check_token(user,token):
        return fail('link')
    if action=='verify':
        if user.is_active or not user.check_password(text(data['password'],256)):
            return fail('link')
        user.is_active=True
        # Invalidate this token even before the first sign-in.
        user.set_password(data['password'])
    elif action=='reset' and user.is_active:
        validate_password(text(data['password'],256),user)
        user.set_password(data['password'])
    elif action=='change' and user.is_active:
        if not user.check_password(text(data['password'],256)):
            return fail('link')
        user.username=user.email=email
        user.set_password(data['password'])
    else:
        return fail('link')
    user.save()
    return JsonResponse({'ok':True})


@never_cache
@require_http_methods(['GET','POST'])
def api(request,action):
    try:
        if request.method=='GET':
            return payload(request) if action=='session' else fail('method',405)
        if request.content_type!='application/json':
            return fail()
        data=json.loads(request.body)
        if not isinstance(data,dict):
            return fail()
        email=text(data.get('email',''),150).strip().lower()
        password=text(data.get('password',''),256)
        if action not in ('sync','logout'):
            if limited(request.META.get('REMOTE_ADDR',''),60) or (email and limited(action+':'+email,8)):
                return fail('limit',429)
        if action in ('register','login','forgot','email'):
            validate_email(email)
        if action=='login':
            user=authenticate(request,username=email,password=password)
            if not user:
                return fail('credentials',401)
            login(request,user)
            return payload(request)
        if action=='register':
            nick=text(data['nick'],48).strip()
            if not nick:
                return fail()
            user=User(username=email,email=email,is_active=False)
            validate_password(password,user)
            with transaction.atomic():
                existing=User.objects.select_for_update().filter(username=email).first()
                if not existing or (not existing.is_active and existing.date_joined<now()-timedelta(minutes=30)):
                    if existing:
                        existing.delete()
                    user.set_password(password)
                    user.save()
                    Profile.objects.create(user=user,nickname=nick)
                elif not existing.is_active and existing.check_password(password):
                    user=existing
                else:
                    return JsonResponse({'ok':True})
            deliver(user,'verify',email,data.get('lang'))
            return JsonResponse({'ok':True})
        if action=='forgot':
            user=User.objects.filter(username=email,is_active=True).first()
            if user:
                deliver(user,'reset',email,data.get('lang'))
            return JsonResponse({'ok':True})
        if action=='redeem':
            return redeem(data)
        user=request.user
        if not user.is_authenticated:
            return fail('expired',401)
        profile=user.profile
        if action=='sync':
            if data.get('account')!=str(profile.pk):
                return fail('expired',403)
            return JsonResponse(synchronize(user,data))
        if action=='profile':
            nick=text(data['nick'],48).strip()
            if not nick:
                return fail()
            profile.nickname=nick
            if 'avatar' in data:
                profile.avatar=avatar(data['avatar'])
            profile.save(update_fields=['nickname','avatar'])
            return payload(request)
        if action=='logout':
            logout(request)
            return payload(request)
        if not user.check_password(password):
            return fail('credentials',403)
        if action=='password':
            new=text(data['new'],256)
            validate_password(new,user)
            user.set_password(new)
            user.save(update_fields=['password'])
            update_session_auth_hash(request,user)
        elif action=='email':
            if not User.objects.filter(username=email).exists():
                deliver(user,'change',email,data.get('lang'))
        elif action=='delete':
            logout(request)
            user.delete()
        else:
            return fail()
        return JsonResponse({'ok':True})
    except (User.DoesNotExist,signing.BadSignature):
        return fail('link')
    except (KeyError,TypeError,ValueError,OverflowError,AttributeError,ValidationError,IntegrityError,
            UnidentifiedImageError,Image.DecompressionBombError):
        return fail()
    except OSError:
        return fail('unavailable',503)
