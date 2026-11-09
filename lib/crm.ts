export const products = ['YÖS','Частные вузы Турции','Госвузы Турции','Китай Foundation / Language','Anadolu онлайн'];
export const stages = ['Новая заявка','Консультация','Выбор программы','Договор','Предоплата','Документы','Подано в вуз','Зачислен','Отказ'];
export type Student = {id:string; name:string; phone:string; country:string; product:string; university:string; specialty:string; stage:string; total:number|null; paid:number|null; nextDate:string; nextAction:string; notes:string; documents:string; contentMonthly:boolean; checklist?:Record<string,boolean>};
