import { env } from 'cloudflare:workers';
import { products, stages } from '@/lib/crm';
import {anadoluSteps} from '@/lib/anadolu';
import {initialStudents} from '@/lib/initial-students';
import {isOwner} from '@/lib/owner';
export const dynamic='force-dynamic';
const json=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store'}});
export async function GET(){if(!await isOwner())return json({error:'Доступ только для владельца'},403);try{const row=await env.DB!.prepare('SELECT payload, revision FROM crm_state WHERE id = ?').bind('students').first<{payload:string;revision:number}>();return json({students:row?JSON.parse(row.payload):initialStudents,revision:row?.revision??0});}catch{return json({error:'Не удалось загрузить данные. Попробуйте обновить страницу.'},503)}}
export async function POST(req:Request){
if(!await isOwner())return json({error:'Доступ только для владельца'},403);
if(req.headers.get('origin')!==new URL(req.url).origin)return json({error:'Недопустимый источник запроса'},403);
try{const body:any=await req.json();if(!Number.isInteger(body.revision)||body.revision<0||!Array.isArray(body.students)||body.students.length>2000)return json({error:'Некорректные данные'},400);
const ids=new Set();for(const s of body.students){if(!s||typeof s.id!=='string'||s.id.length>100||ids.has(s.id)||typeof s.name!=='string'||!s.name.trim()||s.name.length>200||!products.includes(s.product)||!stages.includes(s.stage)||!['Турция','Китай'].includes(s.country))return json({error:'Проверьте имя, страну, продукт и этап'},400);ids.add(s.id);for(const k of ['phone','university','specialty','nextAction','notes','documents','nextDate'])if(typeof s[k]!=='string'||s[k].length>10000)return json({error:'Проверьте поля карточки'},400);for(const k of ['total','paid'])if(s[k]!==null&&(typeof s[k]!=='number'||!Number.isFinite(s[k])||s[k]<0||s[k]>1e12))return json({error:'Суммы должны быть положительными числами'},400);if(typeof s.contentMonthly!=='boolean'||(s.nextDate&&!/^\d{4}-\d{2}-\d{2}$/.test(s.nextDate)))return json({error:'Проверьте дату'},400);}
for(const s of body.students){if(s.checklist!==undefined&&(typeof s.checklist!=='object'||s.checklist===null||Array.isArray(s.checklist)||Object.entries(s.checklist).some(([k,v])=>!anadoluSteps.some(([id])=>id===k)||typeof v!=='boolean')))return json({error:'Некорректный чек-лист'},400);}
const payload=JSON.stringify(body.students);if(payload.length>2000000)return json({error:'Слишком большой объём данных'},400);
const result=body.revision===0?await env.DB!.prepare('INSERT OR IGNORE INTO crm_state(id,payload,revision) VALUES(?,?,1)').bind('students',payload).run():await env.DB!.prepare('UPDATE crm_state SET payload=?, revision=revision+1 WHERE id=? AND revision=?').bind(payload,'students',body.revision).run();
if(!result.meta.changes)return json({error:'Данные изменились в другой вкладке. Обновите список перед повторным сохранением.'},409);return json({revision:body.revision+1});
}catch{return json({error:'Сохранение не выполнено. Проверьте соединение и попробуйте ещё раз.'},503)}}
