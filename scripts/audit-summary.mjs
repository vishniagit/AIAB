import {readFileSync} from 'node:fs';
const path=process.argv[2];let result;try{result=JSON.parse(readFileSync(path,'utf8'))}catch{console.error('Audit report unavailable');process.exit(1)}
if(result.error||!result.metadata?.vulnerabilities){console.error('npm audit failed:',result.error?.summary||'Missing metadata');process.exit(1)}
const counts=result.metadata.vulnerabilities;
console.log('Vulnerability counts:',JSON.stringify(counts));
for(const [name,v] of Object.entries(result.vulnerabilities||{})){console.log(JSON.stringify({name,severity:v.severity,range:v.range,fixAvailable:v.fixAvailable,via:v.via.map(x=>typeof x==='string'?x:{title:x.title,url:x.url,range:x.range,severity:x.severity})}))}
if(process.argv.includes('--strict')&&(counts.high>0||counts.critical>0)){console.error('Release blocked by high/critical dependency vulnerability');process.exit(1)}
