import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Task,TaskCollection} from '../lib/task.ts';
const records=[{id:'a',title:'Estudar árvores',notes:'',categoryId:'study',priority:'high',due:'2026-12-13',done:false,createdAt:''},{id:'b',title:'Ler livro',notes:'',categoryId:null,priority:'low',due:'2026-12-14',done:true,createdAt:''},{id:'c',title:'Estudar listas',notes:'',categoryId:'study',priority:'medium',due:'2026-12-14',done:false,createdAt:''}];
test('atraso ignora tarefas concluídas',()=>{assert.equal(new Task(records[0]).isOverdue('2026-12-14'),true);assert.equal(new Task(records[1]).isOverdue('2026-12-15'),false)});
test('combina categoria, busca e tarefas pendentes',()=>assert.deepEqual(new TaskCollection(records).filter('all','study','ÁRVORES','2026-12-14').map(t=>t.id),['a']));
test('separa hoje, concluídas e atrasadas',()=>{const c=new TaskCollection(records);assert.deepEqual(c.filter('today','','','2026-12-14').map(t=>t.id),['c']);assert.deepEqual(c.filter('done','','','2026-12-14').map(t=>t.id),['b']);assert.deepEqual(c.filter('overdue','','','2026-12-14').map(t=>t.id),['a'])});
