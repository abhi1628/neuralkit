-- api/feedback-migration.sql — run once in Supabase (SQL Editor → New query → paste → Run).
-- Adds the columns that let feedback be filed per page, categorised and moderated.
-- Safe to run more than once. Existing feedback stays visible (approved defaults to true).
-- Afterwards, in Vercel → Settings → Environment Variables, add FEEDBACK_EXTENDED = 1 and redeploy.

alter table public.feedback add column if not exists category text;
alter table public.feedback add column if not exists page     text;
alter table public.feedback add column if not exists email    text;
alter table public.feedback add column if not exists approved boolean not null default true;
alter table public.feedback add column if not exists flagged  boolean not null default false;

-- per-page lookups (/learn/…, /tools/…, /tutorials/…)
create index if not exists feedback_page_idx on public.feedback (page, created_at desc) where approved;

-- Optional: hold every new written comment for review before it appears.
-- Set FEEDBACK_MODERATION = 1 in Vercel, then approve rows by ticking `approved` in the Table Editor.
