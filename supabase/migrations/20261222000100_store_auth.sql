begin;
create table public.store_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.store_admins enable row level security;
revoke all on public.store_admins from public, anon, authenticated;
grant select on public.store_admins to authenticated;
create policy own_membership on public.store_admins for select to authenticated
  using (user_id = (select auth.uid()));

-- Only the public fields that the dashboard edits are stored here.
create table public.store_products (
  id text primary key,
  name text not null check (length(trim(name)) between 1 and 200),
  description text not null check (length(description) <= 10000),
  category text not null,
  price numeric(12,2) not null check (price >= 0 and price <> 'NaN'),
  image text not null check (image ~ '^(https://|data:image/(jpeg|png|webp);base64,)')
);
alter table public.store_products enable row level security;
revoke all on public.store_products from public, anon, authenticated;
grant select on public.store_products to anon, authenticated;
grant insert, update on public.store_products to authenticated;
create policy public_catalog on public.store_products for select to anon, authenticated using (true);
create policy admin_insert on public.store_products for insert to authenticated
  with check (exists (select 1 from public.store_admins where user_id = (select auth.uid())));
create policy admin_update on public.store_products for update to authenticated
  using (exists (select 1 from public.store_admins where user_id = (select auth.uid())))
  with check (exists (select 1 from public.store_admins where user_id = (select auth.uid())));
commit;
