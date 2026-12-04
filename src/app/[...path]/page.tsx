import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import Breadcrumbs from '@/components/sections/Breadcrumbs';
import PageIntro from '@/components/sections/PageIntro';
import Explorer from '@/components/architecture/Explorer';
import Catalog from '@/components/tools/Catalog';
import {AgentDemo,IntegrationMap,CaseCatalog} from '@/components/sections/Demos';
import {departments,services,methodology} from '@/data/content';
import {tools,availability,dataLabels,verifiedToolSources} from '@/data/tools';
import {articles} from '@/data/insights';
import {cases,industries} from '@/data/scenarios';
import Assessment from '@/components/assessment/Assessment';
import Calculator from '@/components/calculator/Calculator';
import Builder from '@/components/architecture/Builder';
import Contact from '@/components/sections/Contact';
const pages:Record<string,[string,string,string?]>={
services:['Услуги бюро','От исследования до эксплуатации: конкретные результаты, этапы и критерии приёмки.','services'],
solutions:['AI для бизнеса','Исследуйте процессы подразделений и подходы к безопасной автоматизации.','solutions'],
architecture:['AI Operating Architecture','Семь слоёв корпоративной AI-платформы.','architecture'],
agents:['AI-агенты','Специализированные модули с управляемыми полномочиями и проверкой результата.','agents'],
tools:['Каталог AI-инструментов','Профессиональный предварительный справочник по технологиям и задачам.','tools'],
integrations:['Интеграции','Проектируем соединение AI с корпоративными системами.','integrations'],
industries:['Отраслевые решения','Сценарии с учётом отраслевых процессов и ограничений.','industries'],
methodology:['AI Architecture Framework','Семь этапов от Discover до Scale.','methodology'],
cases:['Архитектурные сценарии','Демонстрационные концепции, не выполненные коммерческие проекты.','cases'],
insights:['AI Knowledge Hub','Практические рекомендации для руководителей и технических команд.','insights'],
assessment:['Готов ли ваш бизнес к AI?','32 вопроса, восемь направлений, результат без регистрации.'],
calculator:['Экономика AI','Предварительный расчёт, не гарантия экономии.'],
builder:['AI Architecture Builder','Предварительная схема по прозрачным правилам.'],
security:['AI Governance','Безопасность и контроль как часть архитектуры.','security'],
about:['Архитектура интеллекта','Независимый подход: бизнес-задача, измеримость, безопасность и совместимость.','about'],
contact:['Обсудить проект','Подготовьте описание задачи и требований.'],
privacy:['Конфиденциальность','Режим обработки данных и условия включения формы.']
};
export const dynamicParams=false;
export function generateStaticParams(){return [...Object.keys(pages).map(x=>({path:[x]})),...departments.map(d=>({path:['solutions',d.slug]})),...tools.map(t=>({path:['tools',t.slug]})),...cases.map(c=>({path:['cases',c.slug]})),...articles.map(a=>({path:['insights',a.slug]}))]}
function details(path:string[]){const [section,slug]=path;if(path.length===1)return pages[section];if(path.length!==2)return;const d=section==='solutions'?departments.find(x=>x.slug===slug):undefined,t=section==='tools'?tools.find(x=>x.slug===slug):undefined,c=section==='cases'?cases.find(x=>x.slug===slug):undefined,a=section==='insights'?articles.find(x=>x.slug===slug):undefined;if(d)return [d.name,d.task,'solutions'];if(t)return [t.name,t.description];if(c)return [c.title,'Демонстрационный архитектурный сценарий.','cases'];if(a)return [a.title,a.summary]}
export async function generateMetadata({params}:{params:Promise<{path:string[]}>}):Promise<Metadata>{const {path}=await params;const d=details(path);return d?{title:d[0],description:d[1],alternates:{canonical:'/'+path.join('/')},openGraph:{title:d[0],description:d[1]}}:{title:'Страница не найдена'}}
function Flow({items}:{items:string[]}){return <div className="flow">{items.map((x,i)=><span key={i}>{i>0&&<i>→ </i>}{x}</span>)}</div>}
function Rows({items}:{items:{title:string;desc:string;result:string}[]}){return <section className="content light"><div className="shell">{items.map((x,i)=><article className="content-row" id={'service-'+(i+1)} key={x.title}><span className="index">{String(i+1).padStart(2,'0')}</span><div><h2>{x.title}</h2><p>{x.desc}</p></div><div><strong>Образ результата / контроль</strong><p>{x.result}</p></div></article>)}</div></section>}
function Detail({section,slug}:{section:string;slug:string}){if(section==='solutions'){const d=departments.find(x=>x.slug===slug)!;return <article className="shell prose"><h2>Исходный процесс</h2><p>{d.before}.</p><h2>Целевая схема</h2><Flow items={[d.system,'Integration','AI-анализ',d.after,'Проверка сотрудником']}/><h2>Метрики и ограничения</h2><p>{d.metric}. Сначала измерить baseline, согласовать выборку, права и критерии качества. Не разрешать автоматическую запись до проверки владельцем процесса.</p><Link className="link" href="/calculator">Рассчитать экономику ↗</Link></article>}
if(section==='tools'){const t=tools.find(x=>x.slug===slug)!;return <article className="shell prose"><h2>Назначение и бизнес-сценарии</h2><p>{t.description}. Категория: {t.category}. Задача: {t.task}.</p><h2>Условия внедрения</h2><p>API: {availability[t.api]}. Локальное размещение: {availability[t.local]}. Данные: {dataLabels[t.data]}. Лицензия: {t.license}.</p><p>Цена и региональные ограничения: не проверены для конкретного тарифа и юрисдикции. Сведения о хранении, обучении на данных, телеметрии и договорных гарантиях уточняются до пилота.</p><h2>Рекомендации и альтернативы</h2><p>Сравнить качество на контрольной выборке, интеграционные расходы, права доступа и возможность перехода на другого поставщика. Не передавать чувствительные данные до согласования.</p><p>{tools.filter(x=>x.category===t.category&&x.slug!==t.slug).map(x=><Link key={x.slug} href={'/tools/'+x.slug}>{x.name} · </Link>)}</p><h2>Источники</h2><p><a href={t.url} target="_blank" rel="noreferrer">Официальный сайт ↗</a></p>{verifiedToolSources[t.slug]?<p><a href={verifiedToolSources[t.slug]} target="_blank" rel="noreferrer">Официальная справка, просмотрена 04.12.2026 ↗</a></p>:<p>Полная проверка карточки ожидается; предварительная классификация от 04.12.2026.</p>}<Link className="link" href="/tools">Назад к сравнению ↗</Link></article>}
if(section==='cases'){const c=cases.find(x=>x.slug===slug)!;return <article className="shell prose"><p className="note">Синтетический проектный сценарий, не коммерческий кейс. Результаты не измерялись.</p><h2>Контекст и проблема</h2><p>{c.industry} / {c.department}. {c.problem}.</p><h2>Предлагаемое решение</h2><p>{c.solution}.</p><Flow items={[c.systems,'API / ETL','AI Gateway',c.technology,'Human review']}/><h2>Этапы и метрики</h2><p>Аудит данных, проектирование обмена, пилот на согласованной выборке, приёмка и ограниченный запуск. KPI: {c.kpi}. Эффект определяется на пилоте.</p><h2>Риски и ограничения</h2><p>Права доступа, качество данных, цена ошибки, повторные события, ложные ответы. Согласование значимых действий и журналирование обязательны.</p><Link className="link" href="/assessment">Оценить готовность ↗</Link></article>}
const a=articles.find(x=>x.slug===slug)!;return <article className="shell prose"><p className="mono">{a.category} / 04.12.2026</p><h2>Проблема</h2><p>{a.problem}</p><h2>Рекомендуемый подход</h2><p>{a.approach}</p><h2>Практические шаги</h2><ol>{a.steps.map(x=><li key={x}>{x}</li>)}</ol><h2>Архитектура</h2><Flow items={a.architecture}/><h2>Риски</h2><p>{a.risk}</p><h2>Экономика</h2><p>{a.economy}</p><h2>Вывод</h2><p>{a.summary}</p><h2>Источники для дальнейшего изучения</h2>{a.source.map(s=><p key={s}><a href={s} target="_blank" rel="noreferrer">{s}</a></p>)}<Link className="link" href="/tools">Выбрать инструменты ↗</Link></article>}
export default async function Page({params}:{params:Promise<{path:string[]}>}){const {path}=await params;const d=details(path);if(!d)notFound();const [section,slug]=path;let body;if(slug)body=<Detail section={section} slug={slug}/>;else switch(section){
case 'services':body=<Rows items={services.map(s=>({title:s.name,desc:s.desc+' Вход: '+s.input,result:s.result+' Критерий: '+s.metric}))}/>;break;
case 'solutions':body=<section className="shell content"><div className="grid">{departments.map(x=><Link className="tile" key={x.slug} href={'/solutions/'+x.slug}><h3>{x.name}</h3><p>{x.task}</p><span className="arrow">До / после ↗</span></Link>)}</div></section>;break;
case 'architecture':body=<Explorer/>;break;
case 'agents':body=<AgentDemo/>;break;
case 'tools':body=<Catalog/>;break;
case 'integrations':body=<IntegrationMap/>;break;
case 'industries':body=<Rows items={industries.map(x=>({title:x.name,desc:x.systems+' — '+x.task,result:x.risk}))}/>;break;
case 'methodology':body=<Rows items={methodology.map(x=>({title:x.name,desc:x.desc,result:x.result+'. Переход после согласования результата и критериев проверки.'}))}/>;break;
case 'cases':body=<CaseCatalog/>;break;
case 'insights':body=<section className="shell content"><div className="grid">{articles.map(a=><Link className="tile" key={a.slug} href={'/insights/'+a.slug}><span className="mono">{a.category} / 04.12.2026</span><h3>{a.title}</h3><p>{a.summary}</p><span className="arrow">Читать ↗</span></Link>)}</div></section>;break;
case 'assessment':body=<Assessment/>;break;case 'calculator':body=<Calculator/>;break;case 'builder':body=<Builder/>;break;case 'contact':body=<Contact/>;break;
case 'security':body=<Rows items={[{title:'Данные и права',desc:'Классификация, персональные данные, коммерческая тайна, RBAC и изоляция. Определяем допустимые маршруты для каждого класса.',result:'Реестр источников, матрица доступов, шифрование, DLP и управление секретами.'},{title:'Контроль действий',desc:'Prompt injection, минимальные полномочия, allowlist инструментов и human-in-the-loop.',result:'Тесты на обход правил, журнал действий, механизм отказа и согласования.'},{title:'Эксплуатация',desc:'Мониторинг моделей, оценка качества, стоимость, резервное копирование и восстановление.',result:'Реестр рисков, контрольные процедуры, план реагирования и восстановления.'},{title:'Правовой контур',desc:'Применимость 152-ФЗ, GDPR, EU AI Act и отраслевых требований оценивается по юрисдикции и конкретному процессу.',result:'Согласованные требования с юристом и ИБ; соответствие или сертификация не заявляются без доказательств.'}]}/>;break;
case 'about':body=<Rows items={[{title:'Сначала задача',desc:'Не продаём отдельную нейросеть. Анализируем бизнес, процессы и данные.',result:'Согласованный образ результата и измеримые критерии.'},{title:'Инженерная архитектура',desc:'Интеграция в существующую инфраструктуру, независимость поставщиков и проверяемость.',result:'Целевая схема, дорожная карта, риски и TCO.'},{title:'Ответственное внедрение',desc:'AI усиливает сотрудника, а не заменяет контроль и ответственность.',result:'Управляемая эксплуатация и подтверждённая польза.'}]}/>;break;
case 'privacy':body=<article className="shell prose"><h2>Пилотный режим</h2><p>До утверждения реквизитов оператора и окончательной политики сбор заявок по умолчанию отключён. Диагностика, калькулятор и конструктор обрабатывают введённые параметры в браузере. Избранное и сохранённая схема могут храниться в localStorage на устройстве пользователя; их можно удалить в настройках браузера.</p><h2>Подготовка к публикации</h2><p>Оператор сайта обязан утвердить применимую политику, цели, основания, сроки хранения, получателей, порядок обращений и настройки инфраструктуры до включения передачи персональных данных. Этот текст не является окончательной юридической политикой.</p></article>;break;
default:notFound()}
return <><div className="shell"><Breadcrumbs title={d[0]} section={slug?{href:'/'+section,label:pages[section][0]}:undefined}/></div><PageIntro index={'AIAB / '+section.toUpperCase()} title={d[0]} description={d[1]} variant={d[2]}/>{body}</>}
