"""Run only against a local preview with an initialized disposable database."""
import json, urllib.request, urllib.error
base='http://127.0.0.1:4173'
def call(body=None,origin=base):
 h={}
 if body:h.update({'Content-Type':'application/json','Origin':origin})
 req=urllib.request.Request(base+'/api/data',data=json.dumps(body).encode() if body else None,headers=h)
 try:
  with urllib.request.urlopen(req) as r:return r.status,json.load(r)
 except urllib.error.HTTPError as e:return e.code,json.load(e)
assert call({'action':'saveCategory','data':{'name':'Estudos','color':'blue'}},'https://evil.test')[0]==403
status,data=call({'action':'saveCategory','data':{'name':'Estudos','color':'blue'}});assert status==200,(status,data)
c=data['categories'][0]['id']
task={'title':'Testar persistência','notes':'Integração local','categoryId':c,'priority':'high','due':'2026-12-14','done':False}
status,data=call({'action':'saveTask','data':task});assert status==200,(status,data)
t=data['tasks'][0]['id']
assert call()[1]['tasks'][0]['title']==task['title']
call({'action':'saveTask','id':t,'data':{**task,'done':True,'title':'Concluído'}})
assert call()[1]['tasks'][0]['done']==True
call({'action':'saveCategory','id':c,'data':{'name':'Aprendizado','color':'purple'}})
assert call()[1]['categories'][0]['name']=='Aprendizado'
call({'action':'deleteCategory','id':c})
assert call()[1]['tasks'][0]['categoryId']==None
assert call()[1]['categories']==[]
call({'action':'deleteTask','id':t});assert call()[1]['tasks']==[]
print('PASS: acesso sem login, origem, CRUD, persistência e exclusão de categoria preservando tarefas.')
