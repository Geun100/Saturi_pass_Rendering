-- Supabase SQL Editor에서 실행하세요
CREATE TABLE IF NOT EXISTS beta_signups (
  id         UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  email      TEXT        UNIQUE NOT NULL,
  goal       TEXT        NOT NULL,
  character  TEXT        NOT NULL,
  topic      TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- anon 키로 INSERT 허용 (RLS)
ALTER TABLE beta_signups ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_anon_insert"
  ON beta_signups FOR INSERT TO anon
  WITH CHECK (true);
