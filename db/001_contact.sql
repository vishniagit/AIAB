CREATE TABLE IF NOT EXISTS contact_requests (
 id uuid PRIMARY KEY,
 created_at timestamptz NOT NULL DEFAULT now(),
 payload jsonb NOT NULL,
 consent boolean NOT NULL CHECK(consent),
 policy_version text NOT NULL,
 rate_key text NOT NULL
);
CREATE INDEX IF NOT EXISTS contact_requests_created_idx ON contact_requests(created_at);
CREATE INDEX IF NOT EXISTS contact_requests_rate_idx ON contact_requests(rate_key,created_at);
CREATE TABLE IF NOT EXISTS notification_outbox (
 request_id uuid PRIMARY KEY REFERENCES contact_requests(id) ON DELETE CASCADE,
 created_at timestamptz NOT NULL DEFAULT now(),
 sent_at timestamptz,
 attempts integer NOT NULL DEFAULT 0,
 last_attempt_at timestamptz
);
