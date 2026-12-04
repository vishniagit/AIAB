# Linux / Ubuntu deployment

## Gate
Node 22 or Docker Engine + Compose v2; verified build, committed package-lock.json, successful CI and visual acceptance required. Never enable public indexing or contact in an unreviewed deployment. No real credentials in Git.

## First installation
Clone the repository. The tested package-lock.json is committed. Run npm ci, npm test, npm run typecheck, npm run build and npm run e2e (install Playwright Chromium with npx playwright install --with-deps chromium). Use npm ci for reproducible installations. Dependency updates require a new audit and complete validation.

Copy .env.example to .env (chmod 600), set SITE_URL to your approved domain, leave ALLOW_INDEXING=false and CONTACT_ENABLED=false initially. Run docker compose up -d --build web. Verify docker compose ps and curl -f http://127.0.0.1:3000/api/health. Bind to loopback; configure Nginx reverse proxy, real domain and HTTPS certificate. The Nginx template uses an invalid example domain intentionally. Replace it, configure TLS and redirect HTTP to HTTPS. Test nginx -t before reload.

## Contact
Obtain approved legal entity and policy, consent text, processing purpose/retention, appropriate infrastructure and access controls before enabling contact. Set CONTACT_OPERATOR, CONTACT_POLICY_URL (approved HTTPS policy), CONTACT_POLICY_VERSION, CONTACT_RATE_SECRET (random >=32 characters), DATABASE_URL, SMTP settings and POSTGRES_PASSWORD. Use an appropriately encoded connection string to db:5432. For the private reverse-proxy topology only, TRUST_REVERSE_PROXY=true; Nginx must overwrite X-Real-IP and the app must not be publicly accessible directly. Configure restricted access to PostgreSQL, encryption at rest/transport as applicable, retention/deletion and controlled staff access. No PII in application logs or email notifications. A notification contains only the request ID; outbox retries and may deliver duplicates after a crash. Configure CRM or staff access separately; no integration is claimed.

Start db with docker compose --profile contact up -d db, wait for health. The initial SQL runs on a fresh volume; apply it explicitly to existing DBs before enabling (docker compose exec -T db psql -U aiab -d aiab < db/001_contact.sql). Verify synthetic request and SMTP before accepting real data. Then set CONTACT_ENABLED=true and restart web and notify (docker compose --profile contact up -d --build). If any required config is absent, form and API fail closed.

## Backup and update
Database backup: docker compose exec -T db pg_dump -U aiab -d aiab -Fc > aiab-contact.dump. Treat backup as confidential, store encrypted outside the server, rotate according to approved policy, and verify restore into an isolated test DB. Back up environment configuration separately in secret storage. For update, record old Git SHA, back up database, pull reviewed main, run checks, rebuild images and verify health. Rollback by reverting to known working SHA and compatible database migration; never blindly restore over production. No automated production deploy until real infrastructure and acceptance are approved.
