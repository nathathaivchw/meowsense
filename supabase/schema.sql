-- MeowSense Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- CATS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS public.cats (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name        TEXT NOT NULL DEFAULT 'Whiskers',
  hunger      INTEGER NOT NULL DEFAULT 70 CHECK (hunger >= 0 AND hunger <= 100),
  mood        INTEGER NOT NULL DEFAULT 70 CHECK (mood >= 0 AND mood <= 100),
  energy      INTEGER NOT NULL DEFAULT 70 CHECK (energy >= 0 AND energy <= 100),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id)
);

-- ============================================================
-- ACTIVITY LOGS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS public.activity_logs (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  cat_id          UUID NOT NULL REFERENCES public.cats(id) ON DELETE CASCADE,
  action          TEXT NOT NULL CHECK (action IN ('feed', 'play', 'pet', 'sleep')),
  before_hunger   INTEGER NOT NULL,
  before_mood     INTEGER NOT NULL,
  before_energy   INTEGER NOT NULL,
  after_hunger    INTEGER NOT NULL,
  after_mood      INTEGER NOT NULL,
  after_energy    INTEGER NOT NULL,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- CHAT HISTORY TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS public.chat_history (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  cat_id        UUID NOT NULL REFERENCES public.cats(id) ON DELETE CASCADE,
  user_message  TEXT NOT NULL,
  cat_response  TEXT NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- UPDATED_AT TRIGGER
-- ============================================================
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER cats_updated_at
  BEFORE UPDATE ON public.cats
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
ALTER TABLE public.cats ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_history ENABLE ROW LEVEL SECURITY;

-- Cats: users can only access their own cat
CREATE POLICY "Users can view own cat" ON public.cats
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own cat" ON public.cats
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own cat" ON public.cats
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own cat" ON public.cats
  FOR DELETE USING (auth.uid() = user_id);

-- Activity logs: users can access logs for their own cat
CREATE POLICY "Users can view own activity logs" ON public.activity_logs
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.cats WHERE id = cat_id AND user_id = auth.uid())
  );

CREATE POLICY "Users can insert own activity logs" ON public.activity_logs
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM public.cats WHERE id = cat_id AND user_id = auth.uid())
  );

-- Chat history: users can access chat for their own cat
CREATE POLICY "Users can view own chat history" ON public.chat_history
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.cats WHERE id = cat_id AND user_id = auth.uid())
  );

CREATE POLICY "Users can insert own chat history" ON public.chat_history
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM public.cats WHERE id = cat_id AND user_id = auth.uid())
  );

-- ============================================================
-- INDEXES
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_activity_logs_cat_id ON public.activity_logs(cat_id);
CREATE INDEX IF NOT EXISTS idx_activity_logs_created_at ON public.activity_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_chat_history_cat_id ON public.chat_history(cat_id);
CREATE INDEX IF NOT EXISTS idx_chat_history_created_at ON public.chat_history(created_at DESC);
