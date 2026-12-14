"""Run only against a local preview with an initialized disposable database."""
import json, urllib.request, urllib.error, uuid
base='http://127.0.0.1:4173'
def call(user=None,body=None,origin=base):
 h={}
 if user:h.update({'oai-authenticated-user-id':user,'oai-authenticated-user-email':user+'@example.test'})
 if body:h.update({'Content-Type':'application/json','Origin':origin})
 req=urllib.request.Request(base+'/api/data',data=json.dumps(body).encode() if body else None,headers=h)
 try:
  with urllib.request.urlopen(req) as r:return r.status,json.load(r)
 except urllib.error.HTTPError as e:return e.code,json.load(e)
a='qa-'+str(uuid.uuid4());b='qa-'+str(uuid.uuid4())
assert call()[0]==401
assert call(a,{'action':'saveCategory','data':{'name':'Estudos','color':'blue'}},'https://evil.test')[0]==403
status,data=call(a,{'action':'saveCategory','data':{'name':'Estudos','color':'blue'}});assert status==200,(status,data)
c=data['categories'][0]['id']
task={'title':'Testar persistência','notes':'Integração local','categoryId':c,'priority':'high','due':'2026-12-14','done':False}
status,data=call(a,{'action':'saveTask','data':task});assert status==200,(status,data)
t=data['tasks'][0]['id']
assert call(a)[1]['tasks'][0]['title']==task['title']
assert call(b)[1]['tasks']==[]
assert call(b,{'action':'saveTask','data':task})[0]==400
call(b,{'action':'saveTask','id':t,'data':{**task,'categoryId':None,'title':'INTRUSO'}})
assert call(a)[1]['tasks'][0]['title']==task['title']
call(b,{'action':'deleteTask','id':t});assert len(call(a)[1]['tasks'])==1
call(a,{'action':'saveTask','id':t,'data':{**task,'done':True,'title':'Concluído'}})
assert call(a)[1]['tasks'][0]['done']==True
call(a,{'action':'saveCategory','id':c,'data':{'name':'Aprendizado','color':'purple'}})
assert call(a)[1]['categories'][0]['name']=='Aprendizado'
call(a,{'action':'deleteCategory','id':c})
assert call(a)[1]['tasks'][0]['categoryId']==None
assert call(a)[1]['categories']==[]
call(a,{'action':'deleteTask','id':t});assert call(a)[1]['tasks']==[]
print('PASS: login obrigatório, origem, CRUD, persistência, isolamento entre usuários e exclusão de categoria preservando tarefas.')
