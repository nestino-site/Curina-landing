-- Run once on Neon (or any Postgres) for private-viewing revocation persistence.

CREATE TABLE IF NOT EXISTS viewing_tokens (
  jti UUID PRIMARY KEY,
  email TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL,
  revoked BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE INDEX IF NOT EXISTS viewing_tokens_email_idx ON viewing_tokens (email);
