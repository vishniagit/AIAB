export const dimensions=[
{name:'Стратегия',weight:1,questions:['Есть ли утверждённые цели применения AI?','Назначен ли владелец AI-программы?','Связаны ли инициативы с бизнес-метриками?','Есть ли согласованный бюджет и приоритеты?'],recommendation:'Назначить владельца программы и сформировать реестр инициатив с KPI и приоритетами.'},
{name:'Бизнес-процессы',weight:1,questions:['Описаны ли ключевые процессы?','Измеряется ли время и стоимость операций?','Определены ли владельцы процессов?','Есть ли критерии приёмки автоматизации?'],recommendation:'Выбрать один измеримый процесс, описать AS-IS и согласовать базовую метрику.'},
{name:'Данные',weight:1,questions:['Ведётся ли реестр источников данных?','Проверяется ли качество данных?','Назначены ли владельцы наборов данных?','Контролируются ли актуальность и происхождение данных?'],recommendation:'Инвентаризировать источники и сформировать контрольную выборку для пилота.'},
{name:'ИТ-инфраструктура',weight:1,questions:['Есть ли актуальная карта ИТ-систем?','Оценены ли ресурсы для размещения AI?','Есть ли тестовый контур?','Проверяются ли резервные копии и восстановление?'],recommendation:'Подготовить изолированный тестовый контур и оценку вычислительных ресурсов.'},
{name:'Интеграции',weight:1,questions:['Документированы ли интерфейсы систем?','Есть ли управляемый интеграционный слой?','Используются ли сервисные учётные записи с ограниченными правами?','Контролируются ли ошибки и повторные операции?'],recommendation:'Описать API и организовать управляемый канал интеграции с минимальными правами.'},
{name:'Компетенции',weight:1,questions:['Понимают ли сотрудники ограничения AI?','Есть ли обучение проверке ответов?','Есть ли специалисты для сопровождения интеграций?','Есть ли процесс передачи знаний между командами?'],recommendation:'Обучить владельцев пилота проверке результатов и эскалации ошибок.'},
{name:'Безопасность',weight:1,questions:['Классифицированы ли данные?','Согласованы ли допустимые AI-провайдеры?','Контролируются ли доступы и передача данных?','Есть ли аудит действий AI и согласование значимых операций?'],recommendation:'Утвердить классификацию, разрешённые каналы обработки и правила согласования.'},
{name:'Управление изменениями',weight:1,questions:['Согласован ли процесс внедрения изменений?','Есть ли ответственные за обучение пользователей?','Измеряется ли фактический эффект после запуска?','Есть ли процесс отката и разбора инцидентов?'],recommendation:'Определить порядок пилота, обратной связи, отката и оценки фактического эффекта.'}
];
export const questions=dimensions.flatMap((d,dimension)=>d.questions.map((text,index)=>({id:dimension+'-'+index,dimension,text})));
export function assess(answers){
 for(const q of questions){const a=answers[q.id];if(a!==undefined&&a!==null&&(!Number.isInteger(a)||a<0||a>5))throw new RangeError('Score must be 0–5, null, or undefined');}
 const results=dimensions.map((d,i)=>{const qs=questions.filter(q=>q.dimension===i);const known=qs.map(q=>answers[q.id]).filter(a=>typeof a==='number');return {name:d.name,weight:d.weight,score:known.length?known.reduce((a,b)=>a+b,0)/known.length*20:null,known:known.length,total:qs.length,recommendation:d.recommendation}});
 const known=results.reduce((a,d)=>a+d.known,0),answered=questions.filter(q=>answers[q.id]!==undefined).length;
 const weighted=results.filter(d=>d.score!==null).reduce((a,d)=>({sum:a.sum+d.score*d.weight,weight:a.weight+d.weight}),{sum:0,weight:0});
 const score=weighted.weight?weighted.sum/weighted.weight:null;
 const level=score===null?'Недостаточно данных':score<=20?'Начальный':score<=40?'Экспериментальный':score<=60?'Функциональный':score<=80?'Интегрированный':'Системный';
 return {score,level,confidence:known/questions.length*100,answered,total:questions.length,results};
}
