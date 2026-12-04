export const defaults={industry:'Производство',size:'Средний',systems:'ERP, CRM',task:'Корпоративная база знаний',sources:'Документы, справочники',security:'internal',placement:'hybrid',autonomy:'assist'};
const options={size:['Малый','Средний','Крупный'],security:['public','internal','sensitive'],placement:['cloud','local','hybrid'],autonomy:['assist','review','bounded']};
export function validateConfig(x){
 if(!x||typeof x!=='object')throw new Error('Некорректная конфигурация');
 const clean={};
 for(const k of Object.keys(defaults)){const v=x[k];if(typeof v!=='string'||!v.trim()||v.length>180)throw new Error('Некорректное поле: '+k);if(options[k]&&!options[k].includes(v))throw new Error('Недопустимый вариант: '+k);clean[k]=v.trim()}
 return clean;
}
export function generateArchitecture(input){
 const c=validateConfig(input);const warnings=[];
 let placement=c.placement;
 if(c.security==='sensitive'&&placement!=='local'){placement='local';warnings.push('Для предварительной схемы чувствительные данные оставлены в локальном контуре. Внешняя передача возможна только после отдельного согласования.')}
 if(c.security==='internal'&&placement==='cloud')warnings.push('До облачного inference требуется проверить классы данных, условия поставщика и разрешённые маршруты.');
 if(c.autonomy==='bounded')warnings.push('Автономность ограничена безопасными чтениями; значимые действия требуют согласования.');
 if(c.size==='Крупный')warnings.push('Для крупной компании оценить отказоустойчивость, очереди, SSO и распределённую нагрузку.');
 const labels=[c.systems+' / '+c.sources,'API · ETL · ACL','AI Gateway · политика',placement==='local'?'Локальная модель':placement==='cloud'?'Облачный inference':'Разрешённый local / cloud','RAG / поиск','AI Agent · '+c.task,'Проверка человеком','Приложение / интерфейс','Мониторинг · аудит · ИБ'];
 const nodes=labels.map((label,i)=>({id:'n'+i,data:{label},position:{x:(i%3)*255,y:Math.floor(i/3)*130},...(i===2?{type:'default'}:{})}));
 const links=[[0,1],[1,2],[2,3],[2,4],[3,5],[4,5],[5,6],[6,7],[2,8],[6,8]];
 const edges=links.map(([a,b])=>({id:'e'+a+'-'+b,source:'n'+a,target:'n'+b,animated:false}));
 return {config:c,placement,warnings,nodes,edges};
}
export function escapeXML(text){return String(text).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[x]))}
export function graphSVG(nodes,edges){
 const safe=nodes.filter(n=>Number.isFinite(n.position.x)&&Number.isFinite(n.position.y));const minX=Math.min(0,...safe.map(n=>n.position.x))-30,minY=Math.min(0,...safe.map(n=>n.position.y))-30,maxX=Math.max(800,...safe.map(n=>n.position.x+210))+30,maxY=Math.max(430,...safe.map(n=>n.position.y+90))+30;
 const lines=edges.map(e=>{const a=safe.find(n=>n.id===e.source),b=safe.find(n=>n.id===e.target);return a&&b?'<line x1="'+(a.position.x+105)+'" y1="'+(a.position.y+74)+'" x2="'+(b.position.x+105)+'" y2="'+b.position.y+'" stroke="#5271ff" stroke-width="2" marker-end="url(#arrow)"/>':''}).join('');
 const blocks=safe.map(n=>{const words=String(n.data.label).slice(0,210).match(/.{1,24}/gu)||[''];return '<g transform="translate('+n.position.x+' '+n.position.y+')"><rect width="210" height="74" rx="3" fill="#111318" stroke="#79d9ff"/><text x="10" y="16" fill="#f5f5f5" font-size="12" font-family="Arial">'+words.slice(0,4).map((w,i)=>'<tspan x="10" dy="'+(i===0?0:15)+'">'+escapeXML(w)+(i===3&&words.length>4?'…':'')+'</tspan>').join('')+'</text></g>'}).join('');
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+[minX,minY,maxX-minX,maxY-minY].join(' ')+'"><title>AIAB preliminary architecture</title><defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6Z" fill="#5271ff"/></marker></defs><rect x="'+minX+'" y="'+minY+'" width="'+(maxX-minX)+'" height="'+(maxY-minY)+'" fill="#08090b"/>'+lines+blocks+'</svg>';
}
