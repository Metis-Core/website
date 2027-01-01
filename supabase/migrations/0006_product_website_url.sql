-- External site for products that run as their own app (e.g. Aby Socials).
-- `link` stays the on-site detail page; `website_url` is where users sign up.
alter table public.products
  add column if not exists website_url text
  check (website_url is null or website_url ~ '^https://');

notify pgrst, 'reload schema';
