import {eq} from 'drizzle-orm';
import {getDb} from '../db';
import {tasks,categories} from '../db/schema';
export class TaskRepository {
  private db=getDb();
  async list() {return {tasks:await this.db.select().from(tasks),categories:await this.db.select().from(categories)};}
  async categoryExists(id:string) {return (await this.db.select().from(categories).where(eq(categories.id,id))).length>0;}
  async saveTask(id:string|null,data:Omit<typeof tasks.$inferInsert,'id'|'createdAt'>) {
    if(data.categoryId && !await this.categoryExists(data.categoryId)) throw new Error('Categoria inválida.');
    if(id) return this.db.update(tasks).set(data).where(eq(tasks.id,id)).returning();
    return this.db.insert(tasks).values({...data,id:crypto.randomUUID(),createdAt:new Date().toISOString()}).returning();
  }
  async deleteTask(id:string) {return this.db.delete(tasks).where(eq(tasks.id,id)).returning();}
  async saveCategory(id:string|null,data:{name:string;color:string}) {
    if(id)return this.db.update(categories).set(data).where(eq(categories.id,id)).returning();
    return this.db.insert(categories).values({...data,id:crypto.randomUUID()}).returning();
  }
  async deleteCategory(id:string) {
    return this.db.batch([this.db.update(tasks).set({categoryId:null}).where(eq(tasks.categoryId,id)),this.db.delete(categories).where(eq(categories.id,id)).returning()]);
  }
}
