import {env} from 'cloudflare:workers';
import {isOwner} from '@/lib/owner';
import {initialStudents} from '@/lib/initial-students';
import {readCatalogContext} from '@/lib/catalog-programs';
import {products,type Student} from '@/lib/crm';
export const dynamic='force-dynamic';
const reply=(d:unknown,s=200)=>Response.json(d,{status:s,headers:{'Cache-Control':'private, no-store'}});
export async function POST(req:Request){if(!await isOwner())return reply({error:'Доступ только для владельца'},403);if(req.headers.get('origin')!==new URL(req.url).origin)return reply({error:'Недопустимый источник'},403);
try{const b:any=await req.json();if(typeof b.id!=='string'||b.id.length>100||!products.includes(b.product)||!['Турция','Китай'].includes(b.country))return reply({error:'Выберите страну и продукт'},400);if(b.product.startsWith('Китай')!==(b.country==='Китай'))return reply({error:'Продукт не соответствует стране'},400);
const a=await env.DB!.prepare('SELECT * FROM applications WHERE id=?').bind(b.id).first<any>();if(!a)return reply({error:'Анкета не найдена'},404);
const row=await env.DB!.prepare('SELECT payload,revision FROM crm_state WHERE id=?').bind('students').first<{payload:string;revision:number}>();const list:Student[]=row?JSON.parse(row.payload):initialStudents;const studentId='application-'+a.id;
if(list.some(s=>s.id===studentId))return reply({ok:true,studentId,alreadyAccepted:true});
const catalog=readCatalogContext(a.comment);const catalogMatch=catalog?.university.product===b.product;
const student:Student={id:studentId,name:a.name,phone:a.phone,country:b.country,product:b.product,university:catalogMatch?catalog!.university.name:b.product==='Anadolu онлайн'?'Anadolu University':'',specialty:a.specialty,stage:'Новая заявка',total:null,paid:null,nextDate:'',nextAction:'Связаться по анкете и провести первичную консультацию',notes:`Анкета от ${a.created_at}\nГород: ${a.city}\nОбразование: ${a.education}\nГод поступления: ${a.year}\nКомментарий: ${catalog?a.comment.split('\n').slice(1).join('\n'):a.comment}`,documents:'',contentMonthly:false};
const payload=JSON.stringify([...list,student]);const revision=row?.revision??0;
const write=revision===0?env.DB!.prepare('INSERT OR IGNORE INTO crm_state(id,payload,revision) VALUES(?,?,1)').bind('students',payload):env.DB!.prepare('UPDATE crm_state SET payload=?,revision=revision+1 WHERE id=? AND revision=?').bind(payload,'students',revision);
const result=await env.DB!.batch([write,env.DB!.prepare("UPDATE applications SET status='accepted',student_id=? WHERE id=? AND EXISTS(SELECT 1 FROM crm_state,json_each(crm_state.payload) WHERE crm_state.id='students' AND json_extract(json_each.value,'$.id')=?)").bind(studentId,a.id,studentId)]);
if(!result[0].meta.changes)return reply({error:'Данные изменились. Обновите список и повторите.'},409);return reply({ok:true,studentId});
}catch{return reply({error:'Не удалось принять анкету. Обновите список перед повторной попыткой.'},503)}}
