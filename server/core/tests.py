import io
import base64
import json
from datetime import timedelta
from PIL import Image
from django.contrib.auth.models import User
from django.contrib.sessions.models import Session
from django.core import mail
from django.test import Client, TestCase
from django.utils.timezone import now
from .models import Record, Profile, Question, Answer, Exam


class AuthTests(TestCase):
    password='Florin-Ventura-84!47'

    def post(self,endpoint,client=None,status=200,**data):
        client=client or self.client
        response=client.post('/api/'+endpoint,data=json.dumps(data),content_type='application/json')
        self.assertEqual(response.status_code,status,(endpoint,response.content[:100]))
        return response.json()

    def token(self):
        return mail.outbox[-1].body.split('=',1)[1].splitlines()[0]

    def create(self,email='one@example.test'):
        c=Client()
        credentials=dict(email=email,password=self.password)
        self.post('register',c,nick='Alex',**credentials)
        self.post('login',c,status=401,**credentials)
        token=self.token()
        self.post('redeem',c,**{'token':token,'password':self.password,'action':'verify'})
        self.post('redeem',c,status=400,token=token,password=self.password,action='verify')
        result=self.post('login',c,**credentials)
        return c,result['user']['id']

    def test_reset_and_change_password(self):
        c,owner=self.create()
        email='one@example.test'
        self.post('password',c,password=self.password,new='short',status=400)
        self.post('password',c,password=self.password,new=self.password+'New')
        self.post('forgot',email=email)
        token=self.token()
        self.post('redeem',action='reset',token=token,password=self.password+'x')
        self.post('redeem',action='reset',token=token,password=self.password,status=400)
        self.post('sync',c,status=401,account=owner)
        self.post('login',c,email=email,password=self.password+'x')
        self.post('logout',c)
        self.post('sync',c,status=401,account=owner)

    def test_email_expiry_and_deletion(self):
        c,owner=self.create()
        email='user2@example.test'
        self.post('email',c,email=email,password=self.password)
        self.post('redeem',action='change',token=self.token(),password=self.password)
        self.post('login',c,email=email,password=self.password)
        Session.objects.update(expire_date=now()-timedelta(minutes=1))
        self.post('sync',c,status=401,account=owner)
        self.post('login',c,email=email,password=self.password)
        self.post('delete',c,password='bad',status=403)
        self.post('delete',c,password=self.password)
        self.assertFalse(User.objects.exists())
        self.assertFalse(Profile.objects.exists())

    def test_isolation_conflict_and_replay(self):
        a,u=self.create()
        b,v=self.create('two@example.test')
        op={'kind':'favorite','key':'same','revision':0,'value':{'id':'FMA24474'}}
        self.post('sync',a,account=u,ops=[op])
        self.post('sync',a,account=u,ops=[op])
        self.assertEqual(Record.objects.count(),1)
        self.post('sync',b,account=u,status=403,ops=[dict(op,value=None)])
        self.assertEqual(self.post('sync',b,account=v)['rows'],[])
        self.post('sync',b,account=v,ops=[dict(op,value={'id':'other'},owner=u)])
        self.assertEqual(self.post('sync',a,account=u)['rows'][0]['value'],op['value'])
        self.assertTrue(self.post('sync',a,account=u,ops=[dict(op,value=None)])['conflicts'])
        self.post('sync',a,account=u,ops=[dict(op,value=None,revision=1)])
        self.assertEqual(self.post('sync',b,account=v)['rows'][0]['value']['id'],'other')
        self.post('profile',b,nick='Bob',owner=u)
        self.assertEqual(a.get('/api/session').json()['user']['nick'],'Alex')
        self.post('delete',b,password=self.password)
        self.assertEqual(Record.objects.count(),1)
        self.assertIsNone(Record.objects.get().value)

    def test_exam_transaction(self):
        c,account=self.create()
        row={'key':'x','revision':0,'kind':'exam','value':{'date':now().isoformat(),'score':1,'total':1,
            'attempts':[{'id':'a','correct':True,'ms':400}]}}
        self.post('sync',c,account=account,ops=[row,dict(row,key='y',value={})],status=400)
        self.assertEqual(Record.objects.count(),0)
        self.post('sync',c,account=account,ops=[row,row])
        self.assertEqual(Question.objects.count(),1)
        self.assertEqual(Answer.objects.get().elapsed_ms,400)
        self.post('sync',c,account=account,ops=[dict(row,value=None,revision=1)])
        self.assertEqual(Exam.objects.count(),0)

    def test_avatar(self):
        c,_=self.create()
        self.post('profile',c,nick='x',avatar='AAAA',status=400)
        buf=io.BytesIO()
        Image.new('RGB',(800,300)).save(buf,'PNG')
        self.post('profile',c,nick='x',avatar=base64.b64encode(buf.getvalue()).decode())
        self.assertEqual(Image.open(io.BytesIO(Profile.objects.get().avatar)).width,256)

    def test_csrf_static_and_rate(self):
        c=Client(enforce_csrf_checks=True)
        self.post('login',c,status=403)
        self.assertEqual(c.get('/server/local.sqlite3').status_code,404)
        self.assertEqual(c.get('/healthz').status_code,200)
        for i in range(9):
            self.post('login',email='nobody@example.test',password='x',status=401 if i<8 else 429)
