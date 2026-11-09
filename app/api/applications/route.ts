import {env} from 'cloudflare:workers';
import {isOwner} from '@/lib/owner';
import {getUniversity,programs as catalogPrograms,levels,readCatalogContext} from '@/lib/catalog-programs';
import {products} from '@/lib/crm';
import {anadoluLanguages,examCities,validAnadoluSpecialty} from '@/lib/anadolu';
export const dynamic='force-dynamic';
const reply=(d:unknown,s=200)=>Response.json(d,{status:s,headers:{'Cache-Control':'private, no-store'}});
export async function GET(req?:Request){if(!await isOwner())return reply({error:'Доступ только для владельца'},403);try{
if(req&&new URL(req.url).searchParams.get('view')==='overview'){
const [total,latest]=await Promise.all([env.DB!.prepare("SELECT COUNT(*) AS n FROM applications WHERE status='new'").first<{n:number}>(),env.DB!.prepare("SELECT id,name,city,product,created_at AS createdAt FROM applications WHERE status='new' ORDER BY created_at DESC,id DESC LIMIT 5").all()]);
return reply({newCount:total?.n??0,applications:latest.results});
}
const rows=await env.DB!.prepare('SELECT id,name,phone,city,education,country,product,specialty,year,comment,created_at AS createdAt,status,student_id AS studentId FROM applications ORDER BY created_at DESC LIMIT 500').all();return reply({applications:rows.results.map((row:any)=>{const ctx=readCatalogContext(row.comment);return {...row,university:ctx?.university.name||'',studyLevel:ctx?.program?.level||'',studyLanguage:ctx?.program?.language||'',comment:ctx?row.comment.split('\n').slice(1).join('\n'):row.comment}})});}catch{return reply({error:'Не удалось загрузить анкеты'},503)}}
export async function POST(req:Request){if(req.headers.get('origin')!==new URL(req.url).origin)return reply({error:'Недопустимый источник'},403);if(Number(req.headers.get('content-length'))>20000)return reply({error:'Слишком большой запрос'},413);
try{const raw=await req.text();if(raw.length>20000)return reply({error:'Слишком большой запрос'},413);const b=JSON.parse(raw);if(b.website)return reply({ok:true});if(!/^[a-zA-Z0-9-]{16,100}$/.test(b.id??'')||b.consent!==true)return reply({error:'Подтвердите согласие на обработку заявки'},400);
for(const k of ['name','phone','city','education','country','product','specialty','year','comment'])if(typeof b[k]!=='string'||b[k].length>(k==='comment'?2000:250))return reply({error:'Проверьте заполненные поля'},400);
if(!b.name.trim()||!b.city.trim()||b.phone.replace(/\D/g,'').length<10||b.phone.replace(/\D/g,'').length>15||!['Школа','Колледж','Университет','Выпускник','Другое'].includes(b.education)||!['Турция','Китай','Нужна консультация'].includes(b.country)||![...products,'Нужна консультация'].includes(b.product)||!['2026','2027','2028','Позже / не определился'].includes(b.year))return reply({error:'Заполните обязательные поля и проверьте WhatsApp'},400);
if((b.product.startsWith('Китай')&&b.country==='Турция')||(products.includes(b.product)&&!b.product.startsWith('Китай')&&b.country==='Китай'))return reply({error:'Выбранная программа не соответствует стране'},400);
if(b.product==='Anadolu онлайн'&&(!anadoluLanguages.includes(b.studyLanguage)||!examCities.includes(b.examCity)))return reply({error:'Выберите язык обучения и город экзаменов'},400);
if(b.product==='Anadolu онлайн'&&b.studyLanguage==='Английский'&&!catalogPrograms.some(p=>p.universityId==='anadolu'&&p.level===b.studyLevel&&p.name===b.specialty&&p.language==='Английский'))return reply({error:'Это направление недоступно в выбранном уровне на английском языке'},400);
if(b.product==='Anadolu онлайн'&&!validAnadoluSpecialty(b.studyLevel,b.specialty))return reply({error:'Выберите уровень программы и специальность из его списка'},400);
const selectedUniversity=b.universityId?getUniversity(b.universityId):undefined;
const selectedProgram=b.programId?catalogPrograms.find(p=>p.id===b.programId):undefined;
if((b.universityId&&!selectedUniversity)||(selectedUniversity&&selectedUniversity.product!==b.product)||(b.programId&&(!selectedProgram||selectedProgram.universityId!==selectedUniversity?.id||selectedProgram.name!==b.specialty||selectedProgram.level!==b.studyLevel)))return reply({error:'Проверьте выбранные университет, уровень и программу'},400);
if(selectedProgram&&['Турецкий','Английский'].includes(selectedProgram.language)&&b.studyLanguage!==selectedProgram.language)return reply({error:'Язык не соответствует выбранной программе'},400);
if(b.studyLevel&&!levels.includes(b.studyLevel))return reply({error:'Проверьте уровень обучения'},400);
if(b.product==='Anadolu онлайн')b.comment=`Anadolu · Уровень: ${b.studyLevel} · Язык: ${b.studyLanguage} · Экзамены: ${b.examCity}\n${b.comment}`;
if(selectedUniversity)b.comment='Каталог InterEdu: '+JSON.stringify({universityId:selectedUniversity.id,programId:selectedProgram?.id||''})+'\n'+(b.studyLevel?'Уровень: '+b.studyLevel+'\n':'')+b.comment;
const existing=await env.DB!.prepare('SELECT id FROM applications WHERE id=?').bind(b.id).first();if(existing)return reply({ok:true,id:b.id});
const now=new Date().toISOString();const hourAgo=new Date(Date.now()-3600000).toISOString();const rate=await env.DB!.prepare('SELECT COUNT(*) AS n FROM applications WHERE created_at>?').bind(hourAgo).first<{n:number}>();if((rate?.n??0)>=100)return reply({error:'Сейчас поступает много заявок. Попробуйте позже.'},429);
const values=['name','phone','city','education','country','product','specialty','year','comment'].map(k=>b[k].trim());await env.DB!.prepare('INSERT OR IGNORE INTO applications(id,name,phone,city,education,country,product,specialty,year,comment,created_at,status,consent_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)').bind(b.id,...values,now,'new',now).run();return reply({ok:true,id:b.id});
}catch{return reply({error:'Анкета не отправлена. Попробуйте ещё раз.'},503)}}
