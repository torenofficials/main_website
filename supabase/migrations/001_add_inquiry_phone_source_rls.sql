-- Safe migration for public.inquiries
-- Preserves existing records and columns; adds phone and source if missing.

ALTER TABLE public.inquiries
  ADD COLUMN IF NOT EXISTS phone text DEFAULT '',
  ADD COLUMN IF NOT EXISTS source text DEFAULT 'full-form';

-- Enable Row Level Security so anonymous/public users cannot read, insert, update, or delete directly.
-- All operations go through the trusted server-side API using SUPABASE_SECRET_KEY.
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

-- Drop any permissive public policies if they exist (idempotent)
DROP POLICY IF EXISTS "Allow public read" ON public.inquiries;
DROP POLICY IF EXISTS "Allow public insert" ON public.inquiries;
DROP POLICY IF EXISTS "Allow public update" ON public.inquiries;
DROP POLICY IF EXISTS "Allow public delete" ON public.inquiries;
