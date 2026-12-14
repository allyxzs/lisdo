import {and,eq} from 'drizzle-orm';
import {getDb} from '../db';
import {tasks,categories} from '../db/schema';
export class TaskRepository {
  private db=getDb();
  constructor(private userId:string) {}
  async list() {return {tasks:await this.db.select().from(tasks).where(eq(tasks.userId,this.userId)),categories:await this.db.select().from(categories).where(eq(categories.userId,this.userId))};}
  async categoryExists(id:string) {return (await this.db.select().from(categories).where(and(eq(categories.id,id),eq(categories.userId,this.userId)))).length>0;}
  async saveTask(id:string|null,data:Omit<typeof tasks.$inferInsert,'id'|'userId'|'createdAt'>) {
    if(data.categoryId && !await this.categoryExists(data.categoryId)) throw new Error('Categoria inválida.');
    if(id) return this.db.update(tasks).set(data).where(and(eq(tasks.id,id),eq(tasks.userId,this.userId))).returning();
    return this.db.insert(tasks).values({...data,id:crypto.randomUUID(),userId:this.userId,createdAt:new Date().toISOString()}).returning();
  }
  async deleteTask(id:string) {return this.db.delete(tasks).where(and(eq(tasks.id,id),eq(tasks.userId,this.userId))).returning();}
  async saveCategory(id:string|null,data:{name:string;color:string}) {
    if(id)return this.db.update(categories).set(data).where(and(eq(categories.id,id),eq(categories.userId,this.userId))).returning();
    return this.db.insert(categories).values({...data,id:crypto.randomUUID(),userId:this.userId}).returning();
  }
  async deleteCategory(id:string) {
    return this.db.batch([this.db.update(tasks).set({categoryId:null}).where(and(eq(tasks.categoryId,id),eq(tasks.userId,this.userId))),this.db.delete(categories).where(and(eq(categories.id,id),eq(categories.userId,this.userId))).returning()]);
  }
}
