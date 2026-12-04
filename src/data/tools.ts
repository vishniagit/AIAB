export type Tool={slug:string;name:string;category:string;url:string;description:string;task:string;api:'yes'|'no'|'check';local:'yes'|'no'|'check';data:'local'|'cloud'|'depends';license:string};
const rows: [string,string,string,string,string,string,Tool['api'],Tool['local'],Tool['data'],string][]=[
['chatgpt','ChatGPT / OpenAI','Ассистенты','https://openai.com/','Генерация, анализ и работа с корпоративным контекстом','Документы и аналитика','yes','no','cloud','Коммерческий сервис; API отдельно'],
['claude','Claude / Anthropic','Ассистенты','https://www.anthropic.com/','Анализ текста, документов и создание черновиков','Документы и аналитика','yes','no','cloud','Коммерческий сервис'],
['gemini','Google Gemini','Ассистенты','https://ai.google.dev/','Мультимодальные задачи и интеграции с моделями','Документы и аналитика','yes','no','cloud','Коммерческие API и сервисы'],
['copilot','Microsoft Copilot','Ассистенты','https://www.microsoft.com/microsoft-365/copilot','Работа с офисными процессами и корпоративным контентом','Документы и аналитика','check','no','cloud','Зависит от продукта и подписки'],
['perplexity','Perplexity','Исследования','https://www.perplexity.ai/','Поиск информации и подготовка исследовательских обзоров','Поиск','yes','no','cloud','Коммерческий сервис'],
['notebooklm','Gemini Notebook (NotebookLM)','Исследования','https://notebooklm.google/','Работа с набором источников и заметками','Поиск','check','no','cloud','Условия зависят от редакции'],
['cursor','Cursor','Разработка','https://cursor.com/','IDE с AI-поддержкой разработки','Код','check','no','cloud','Коммерческий продукт'],
['codex','Codex','Разработка','https://openai.com/codex/','Агент разработки, изменения кода и проверка задач','Код','check','check','depends','Условия подписки/API'],
['claude-code','Claude Code','Разработка','https://www.anthropic.com/claude-code','Терминальный агент для программирования','Код','check','check','depends','Коммерческий продукт'],
['github-copilot','GitHub Copilot','Разработка','https://github.com/features/copilot','Поддержка разработки и работы с кодом','Код','check','no','cloud','Коммерческий продукт'],
['mistral','Mistral','Модели','https://docs.mistral.ai/','Семейство моделей и inference API','Документы и аналитика','yes','check','depends','Лицензия зависит от модели'],
['deepseek','DeepSeek','Модели','https://www.deepseek.com/','Языковые модели и API','Документы и аналитика','yes','yes','depends','Лицензия зависит от модели'],
['llama','Llama','Модели','https://www.llama.com/','Семейство моделей для собственного inference','Документы и аналитика','check','yes','depends','Лицензия конкретной модели'],
['qwen','Qwen','Модели','https://qwenlm.github.io/','Семейство языковых и мультимодальных моделей','Документы и аналитика','check','yes','depends','Лицензия конкретной модели'],
['gigachat','GigaChat','Модели','https://developers.sber.ru/portal/products/gigachat','API языковых моделей для русскоязычных сценариев','Документы и аналитика','yes','check','depends','Условия поставщика'],
['yandex','Yandex AI Studio','Модели','https://yandex.cloud/ru/services/ai-studio','Платформа AI и модельные API','Документы и аналитика','yes','check','depends','Условия поставщика'],
['ollama','Ollama','Инфраструктура','https://ollama.com/','Запуск совместимых моделей на своей машине','Развёртывание','yes','yes','local','Лицензия ПО и модели различаются'],
['vllm','vLLM','Инфраструктура','https://docs.vllm.ai/','Сервер inference для поддерживаемых моделей','Развёртывание','yes','yes','local','Лицензия ПО и модели различаются'],
['n8n','n8n','Автоматизация','https://docs.n8n.io/','Оркестрация workflow и интеграций','Процессы','yes','yes','depends','Fair-code; проверить коммерческие условия'],
['make','Make','Автоматизация','https://www.make.com/','Конструирование автоматизированных сценариев','Процессы','yes','no','cloud','Коммерческий сервис'],
['zapier','Zapier','Автоматизация','https://zapier.com/','Автоматизация связей между приложениями','Процессы','yes','no','cloud','Коммерческий сервис'],
['dify','Dify','Агенты','https://dify.ai/','Конструктор AI-приложений и workflow','Процессы','yes','yes','depends','Условия лицензии и размещения'],
['flowise','Flowise','Агенты','https://flowiseai.com/','Визуальная сборка LLM-сценариев','Процессы','yes','yes','depends','Условия лицензии и редакции'],
['langgraph','LangGraph','Агенты','https://www.langchain.com/langgraph','Оркестрация графов и состояния агентов','Процессы','check','yes','depends','Библиотека и коммерческие сервисы различаются'],
['llamaindex','LlamaIndex','Базы знаний','https://www.llamaindex.ai/','Индексация данных и построение RAG','Поиск','check','yes','depends','Библиотеки и сервисы различаются'],
['qdrant','Qdrant','Векторный поиск','https://qdrant.tech/documentation/','Поиск по векторам и метаданным','Поиск','yes','yes','depends','Открытое ПО и облако'],
['pgvector','pgvector','Векторный поиск','https://github.com/pgvector/pgvector','Векторный поиск внутри PostgreSQL','Поиск','check','yes','local','Расширение PostgreSQL'],
['langfuse','Langfuse','Мониторинг','https://langfuse.com/','Трассировка, оценка и наблюдаемость LLM','Контроль качества','yes','yes','depends','Условия редакции и размещения'],
['elevenlabs','ElevenLabs','Голос','https://elevenlabs.io/','Синтез и обработка голоса','Медиа','yes','check','cloud','Коммерческий сервис'],
['whisper','Whisper','Голос','https://github.com/openai/whisper','Распознавание речи на поддерживаемых языках','Медиа','check','yes','local','Лицензия модели и реализации'],
['midjourney','Midjourney','Изображения','https://www.midjourney.com/','Генерация визуальных концептов','Медиа','check','no','cloud','Коммерческий сервис'],
['runway','Runway','Видео','https://runwayml.com/','Генерация и преобразование видео','Медиа','yes','no','cloud','Коммерческий сервис']
];
export const tools:Tool[]=rows.map(([slug,name,category,url,description,task,api,local,data,license])=>({slug,name,category,url,description,task,api,local,data,license}));
export const verifiedToolSources:Record<string,string>={"mistral":"https://docs.mistral.ai/inference","n8n":"https://docs.n8n.io/","qdrant":"https://qdrant.tech/documentation/embeddings/ollama/","chatgpt":"https://developers.openai.com/api/docs/guides/your-data","claude":"https://platform.claude.com/docs/en/intro","gemini":"https://aistudio.google.com/docs/available-regions","copilot":"https://learn.microsoft.com/en-us/microsoft-365/copilot/microsoft-365-copilot-privacy","perplexity":"https://docs.perplexity.ai/docs/getting-started/overview","notebooklm":"https://support.google.com/gemininotebook/answer/17004255?hl=ru","cursor":"https://trust.cursor.com/faq?s=d662549xin8in5bi4cdaxa","github-copilot":"https://docs.github.com/en/copilot/get-started/about-github-copilot","claude-code":"https://code.claude.com/docs/en/overview","deepseek":"https://api-docs.deepseek.com/","ollama":"https://ollama.com/library"};
export const availability={yes:'Предусмотрено',no:'Не основной режим',check:'Уточнить по редакции'} as const;
export const dataLabels={local:'Возможен локальный контур',cloud:'Внешний сервис',depends:'Зависит от конфигурации'} as const;
