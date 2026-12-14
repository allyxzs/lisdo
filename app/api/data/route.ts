import {getChatGPTUser} from '../../chatgpt-auth';
import {TaskRepository} from '../../../lib/repository';
import {z} from 'zod';
const task=z.object({title:z.string().trim().min(1).max(180),notes:z.string().max(4000).default(''),categoryId:z.string().uuid().nullable(),priority:z.enum(['low','medium','high']),due:z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(v=>!isNaN(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v).nullable(),done:z.boolean()});
const category=z.object({name:z.string().trim().min(1).max(40),color:z.enum(['green','blue','purple','orange','pink'])});
export async function GET(){const u=await getChatGPTUser();if(!u)return Response.json({error:'Entre para continuar.'},{status:401});return Response.json(await new TaskRepository(u.userId).list(),{headers:{'Cache-Control':'no-store'}});}
export async function POST(request:Request){
 const u=await getChatGPTUser();if(!u)return Response.json({error:'Entre para continuar.'},{status:401});
 const origin=request.headers.get('origin');if(!origin||origin!==new URL(request.url).origin)return Response.json({error:'Origem inválida.'},{status:403});
 try {const body=z.object({action:z.string(),id:z.string().nullable().optional(),data:z.unknown()}).parse(await request.json());const action=z.enum(['saveTask','deleteTask','saveCategory','deleteCategory']).parse(body.action);const id=z.string().uuid().nullable().parse(body.id??null);const repo=new TaskRepository(u.userId);
 if(action==='saveTask')await repo.saveTask(id,task.parse(body.data));
 if(action==='saveCategory')await repo.saveCategory(id,category.parse(body.data));
 if(action==='deleteTask'){if(!id)throw Error();await repo.deleteTask(id);}
 if(action==='deleteCategory'){if(!id)throw Error();await repo.deleteCategory(id);}
 return Response.json(await repo.list());
 }catch{return Response.json({error:'Não foi possível salvar. Confira os campos e tente novamente.'},{status:400});}
}
