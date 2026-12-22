-- Initial migration for Chowdhury Designer project enquiries.
-- Apply in Supabase SQL Editor or via Supabase CLI.
-- Keep RLS enabled with no public policies; only the server-side service role inserts rows.

CREATE TABLE IF NOT EXISTS public.enquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL CHECK (char_length(full_name) BETWEEN 1 AND 120),
    phone TEXT NOT NULL CHECK (char_length(phone) BETWEEN 7 AND 30),
    email TEXT,
    location TEXT NOT NULL CHECK (char_length(location) BETWEEN 1 AND 200),
    property_type TEXT,
    service TEXT NOT NULL,
    budget_range TEXT,
    project_timeline TEXT,
    requirements TEXT CHECK (char_length(requirements) <= 3000),
    source TEXT DEFAULT 'website',
    source_page TEXT,
    project_slug TEXT,
    utm_source TEXT,
    utm_medium TEXT,
    utm_campaign TEXT,
    status TEXT NOT NULL DEFAULT 'new'
        CHECK (status IN ('new', 'contacted', 'qualified', 'quotation_sent', 'won', 'lost')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS enquiries_created_at_idx
    ON public.enquiries (created_at DESC);

CREATE INDEX IF NOT EXISTS enquiries_status_idx
    ON public.enquiries (status);

ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.enquiries FROM anon, authenticated;
