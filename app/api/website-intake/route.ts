import {env} from 'cloudflare:workers';
import {POST as saveApplication} from '../applications/route';
export const dynamic='force-dynamic';
async function hash(v:string){return new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)))}
export async function POST(req:Request){const key=(env as unknown as {PUBLIC_SITE_BRIDGE_KEY?:string}).PUBLIC_SITE_BRIDGE_KEY;const received=req.headers.get('X-InterEdu-Bridge');if(!key||!received)return Response.json({error:'Нет доступа'},{status:403});const a=await hash(key),b=await hash(received);let diff=0;for(let i=0;i<a.length;i++)diff|=a[i]^b[i];if(diff)return Response.json({error:'Нет доступа'},{status:403});const raw=await req.text();if(raw.length>20000)return Response.json({error:'Слишком большой запрос'},{status:413});const url=new URL('/api/applications',req.url);return saveApplication(new Request(url,{method:'POST',headers:{'Content-Type':'application/json','Origin':url.origin},body:raw}))}
