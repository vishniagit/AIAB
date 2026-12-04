import {z} from 'zod';
import {createHmac,randomUUID} from 'node:crypto';
import {database} from '@/lib/db';
import {contactConfig} from '@/lib/contact-config';
export const runtime='nodejs';
export const dynamic='force-dynamic';
const schema=z.object({name:z.string().trim().min(1).max(100),company:z.string().trim().min(1).max(150),role:z.string().trim().max(100),contact:z.string().trim().min(3).max(150),industry:z.string().trim().max(100),size:z.string().trim().max(100),direction:z.string().trim().max(100),description:z.string().trim().min(10).max(3000),systems:z.string().trim().max(300),placement:z.string().trim().max(100),consent:z.literal(true),policyVersion:z.string().max(100),website:z.literal('')}).strict();
function reply(body:object,status=200){return Response.json(body,{status,headers:{'Cache-Control':'no-store'}})}
export function GET(){return reply(contactConfig())}
export async function POST(request:Request){
 const config=contactConfig();if(!config.enabled)return reply({error:'Приём заявок не настроен'},503);
 try{if(request.headers.get('origin')!==new URL(process.env.SITE_URL!).origin)return reply({error:'Недопустимый источник'},403)}catch{return reply({error:'Приём заявок не настроен'},503)}
 if(!(request.headers.get('content-type')||'').toLowerCase().startsWith('application/json'))return reply({error:'Требуется JSON'},415);
 const reader=request.body?.getReader();if(!reader)return reply({error:'Нет данных'},400);
 let size=0;const chunks:Uint8Array[]=[];try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>20000){await reader.cancel();return reply({error:'Слишком большой запрос'},413)}chunks.push(value)}}catch{return reply({error:'Некорректный запрос'},400)}
 let raw:unknown;try{raw=JSON.parse(Buffer.concat(chunks).toString('utf8'))}catch{return reply({error:'Некорректный JSON'},400)}
 const parsed=schema.safeParse(raw);if(!parsed.success||parsed.data.policyVersion!==config.policyVersion)return reply({error:'Проверьте поля и актуальность согласия'},400);
 const d=parsed.data;const ip=process.env.TRUST_REVERSE_PROXY==='true'?(request.headers.get('x-real-ip')||'unknown').slice(0,80):'unproxied';const key=createHmac('sha256',process.env.CONTACT_RATE_SECRET!).update(ip).digest('hex');
 let client;try{client=await database().connect();await client.query('BEGIN');await client.query("SELECT pg_advisory_xact_lock(hashtext('aiab-contact-global'))");const counts=await client.query("SELECT count(*)::int AS total, count(*) FILTER (WHERE rate_key=$1)::int AS personal FROM contact_requests WHERE created_at>now()-interval '1 hour'",[key]);if(counts.rows[0].total>=100||counts.rows[0].personal>=5){await client.query('ROLLBACK');return reply({error:'Слишком много заявок. Попробуйте позже.'},429)}
 const id=randomUUID();const {website,consent,policyVersion,...payload}=d;void website;await client.query('INSERT INTO contact_requests(id,payload,consent,policy_version,rate_key) VALUES($1,$2::jsonb,$3,$4,$5)',[id,JSON.stringify(payload),consent,policyVersion,key]);await client.query('INSERT INTO notification_outbox(request_id) VALUES($1)',[id]);await client.query('COMMIT');return reply({accepted:true,id},201)
 }catch{if(client)try{await client.query('ROLLBACK')}catch{};return reply({error:'Не удалось сохранить заявку. Повторите позже.'},503)}finally{client?.release()}
}
