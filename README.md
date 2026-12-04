# AI Architecture Bureau / AIAB
Проектируем архитектуру интеллектуального бизнеса. Русскоязычное веб-приложение на Next.js App Router, React, TypeScript и Three.js.
## Запуск (Node 22+)
```bash
npm install
npm test
npm run typecheck
npm run build
npm run dev
```
Открыть http://localhost:3000. После первой успешной установки зафиксировать package-lock.json; затем использовать npm ci.
Для production: docs/DEPLOYMENT.md. Внешние AI API и реальные CRM не подключены; сценарии обозначены как демонстрационные. Не включать сбор заявок до согласования оператора и политики ПДн. QA_STATUS.md — фактические результаты проверок.
