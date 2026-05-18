create extension if not exists "pgcrypto";

create table if not exists public.campaign_documents (
  id uuid primary key default gen_random_uuid(),
  agency_id uuid not null,
  title text not null,
  source_filename text not null,
  storage_path text not null,
  mime_type text not null default 'application/pdf',
  uploaded_by uuid not null,
  status text not null default 'uploaded' check (status in ('uploaded', 'extracted', 'analyzed', 'error')),
  uploaded_at timestamptz not null default now()
);

create table if not exists public.document_text_extractions (
  id uuid primary key default gen_random_uuid(),
  document_id uuid not null references public.campaign_documents(id) on delete cascade,
  extracted_text text not null,
  page_count integer,
  extractor_version text not null default 'v1',
  created_at timestamptz not null default now()
);

create table if not exists public.strategic_briefs (
  id uuid primary key default gen_random_uuid(),
  document_id uuid not null unique references public.campaign_documents(id) on delete cascade,
  model text not null,
  summary_executive text not null,
  key_findings jsonb not null default '[]'::jsonb,
  reputational_risks jsonb not null default '[]'::jsonb,
  narrative_opportunities jsonb not null default '[]'::jsonb,
  communication_recommendations jsonb not null default '[]'::jsonb,
  critical_questions jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_campaign_documents_status on public.campaign_documents(status);
create index if not exists idx_extractions_document_id on public.document_text_extractions(document_id);
