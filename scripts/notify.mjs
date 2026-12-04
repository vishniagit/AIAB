import pg from 'pg';
import nodemailer from 'nodemailer';
const {Pool}=pg;
const required=['DATABASE_URL','SMTP_HOST','SMTP_FROM','SMTP_TO'];
if(process.env.CONTACT_ENABLED!=='true'||required.some(k=>!process.env[k])){
 console.error('Notification worker disabled or not configured. Outbox will remain pending.');
 process.exit(1);
}
const port=Number(process.env.SMTP_PORT||587);
const transport=nodemailer.createTransport({host:process.env.SMTP_HOST,port,secure:port===465,requireTLS:port!==465,auth:process.env.SMTP_USER?{user:process.env.SMTP_USER,pass:process.env.SMTP_PASSWORD}:undefined,disableFileAccess:true,disableUrlAccess:true,connectionTimeout:8000,greetingTimeout:8000,socketTimeout:15000});
const pool=new Pool({connectionString:process.env.DATABASE_URL,max:1,connectionTimeoutMillis:5000});
let running=true;process.on('SIGTERM',()=>{running=false});process.on('SIGINT',()=>{running=false});
async function next(){const client=await pool.connect();try{await client.query('BEGIN');const r=await client.query("SELECT request_id FROM notification_outbox WHERE sent_at IS NULL AND (last_attempt_at IS NULL OR last_attempt_at<now()-interval '5 minutes') ORDER BY created_at LIMIT 1 FOR UPDATE SKIP LOCKED");if(!r.rowCount){await client.query('COMMIT');return false}const id=r.rows[0].request_id;let sent=false;try{await transport.sendMail({from:process.env.SMTP_FROM,to:process.env.SMTP_TO,subject:'AIAB: new project request',text:'Новая заявка AIAB. Идентификатор: '+id+'. Просмотрите в утверждённом защищённом рабочем контуре. Персональные данные в уведомление не включены.'});sent=true}catch{console.error('SMTP delivery failed; will retry')}
await client.query('UPDATE notification_outbox SET attempts=attempts+1,last_attempt_at=now(),sent_at=CASE WHEN $2 THEN now() ELSE sent_at END WHERE request_id=$1',[id,sent]);await client.query('COMMIT');return true
}catch{try{await client.query('ROLLBACK')}catch{};throw new Error('Outbox operation failed')}finally{client.release()}}
while(running){try{if(!await next())await new Promise(r=>setTimeout(r,5000))}catch{console.error('Notification worker error');await new Promise(r=>setTimeout(r,10000))}}
await pool.end();transport.close();
