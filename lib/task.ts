export type TaskRecord = {id:string;title:string;notes:string;categoryId:string|null;priority:string;due:string|null;done:boolean;createdAt:string};
export type Category = {id:string;name:string;color:string};
export class Task {
  constructor(public readonly data:TaskRecord) {}
  isOverdue(today:string) { return !this.data.done && !!this.data.due && this.data.due < today; }
}
export class TaskCollection {
  private items:Map<string,Task>;
  constructor(records:TaskRecord[]) { this.items=new Map(records.map(r=>[r.id,new Task(r)])); }
  filter(view:string,category:string,query:string,today:string) {
    return [...this.items.values()].filter(t=>(!category||t.data.categoryId===category)&&t.data.title.toLocaleLowerCase('pt-BR').includes(query.toLocaleLowerCase('pt-BR'))&&(view==='done'?t.data.done:view==='today'?!t.data.done&&t.data.due===today:view==='overdue'?t.isOverdue(today):!t.data.done)).map(t=>t.data);
  }
}
