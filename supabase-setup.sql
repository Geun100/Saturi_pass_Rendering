-- Supabase SQL Editor에서 실행하세요
CREATE TABLE IF NOT EXISTS beta_signups (
  id         UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  email      TEXT        UNIQUE NOT NULL,
  goal       TEXT        NOT NULL,
  character  TEXT        NOT NULL,
  topic      TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 이메일 인덱스
CREATE INDEX IF NOT EXISTS beta_signups_email_idx ON beta_signups (email);
