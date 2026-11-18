-- SLF Rolodex: social media links per office (Facebook, Instagram, YouTube, TikTok, X).
-- Additive and safe to run twice. Run BEFORE deploying the social-links change.
alter table public.contacts
    add column if not exists socials jsonb not null default '{}'::jsonb;

comment on column public.contacts.socials is
    'Office social links as full URLs: {"facebook","instagram","youtube","tiktok","x"}. Missing key = no link.';
