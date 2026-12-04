import http from 'node:http';
import fs from 'node:fs/promises';
import {createReadStream} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {spawn} from 'node:child_process';
const root=path.resolve(fileURLToPath(new URL('./site/',import.meta.url)));
const host='127.0.0.1';
const port=Number(process.env.PORT||4173);
if(!Number.isInteger(port)||port<1024||port>65535)throw new Error('Invalid PORT');
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.mjs':'application/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.txt':'text/plain; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.avif':'image/avif','.ico':'image/x-icon','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf','.map':'application/json','.webmanifest':'application/manifest+json'};
const json=(res,status,body)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(body))};
async function fileFor(name){let p=path.resolve(root,'.'+name);if(p!==root&&!p.startsWith(root+path.sep))return null;try{const st=await fs.stat(p);if(st.isDirectory())p=path.join(p,'index.html');const f=await fs.stat(p);if(f.isFile())return {p,size:f.size}}catch{}return null}
const server=http.createServer(async(req,res)=>{
 let name;try{name=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);if(name.includes('\\')||name.includes('\0'))throw Error()}catch{res.writeHead(400);res.end();return}
 if(name==='/api/contact'||name==='/api/contact/'){req.resume();return req.method==='GET'?json(res,200,{enabled:false,operator:'',policyUrl:'',policyVersion:''}):json(res,503,{error:'Приём заявок отключён в локальном тестовом контуре'})}
 if(name==='/api/health'||name==='/api/health/')return json(res,200,{status:'ok',service:'aiab',mode:'static-preview'});
 if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405,{'Allow':'GET, HEAD'});res.end();return}
 try{let file=await fileFor(name),status=200;if(!file){file=await fileFor('/404.html');status=404}if(!file){res.writeHead(404);res.end('Not found');return}res.writeHead(status,{'Content-Type':mime[path.extname(file.p).toLowerCase()]||'application/octet-stream','Content-Length':file.size,'X-Content-Type-Options':'nosniff','Cache-Control':name.startsWith('/_next/static/')?'public, max-age=3600':'no-cache','Referrer-Policy':'no-referrer'});if(req.method==='HEAD'){res.end();return}const stream=createReadStream(file.p);stream.on('error',()=>res.destroy());stream.pipe(res)}catch{if(!res.headersSent)res.writeHead(500);res.end()}
});
server.on('error',e=>{console.error('AIAB preview:',e.message);process.exit(1)});
server.listen(port,host,()=>{const url='http://'+host+':'+port+'/';console.log('\nAIAB / LOCAL TEST ENVIRONMENT\n'+url+'\nContact collection disabled. Ctrl+C to stop.\n');if(process.argv.includes('--open')){const [cmd,args]=process.platform==='win32'?['cmd.exe',['/d','/s','/c','start','',url]]:process.platform==='darwin'?['open',[url]]:['xdg-open',[url]];const p=spawn(cmd,args,{stdio:'ignore',detached:true});p.on('error',()=>{});p.unref()}});
