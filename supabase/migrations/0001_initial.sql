-- All Nations Kapsalon: step 1 schema
-- Salons, staff access, services, price list, opening hours, closures, page text and photos.
--
-- Every table carries salon_id, so more salons can be added later without changing the structure.
-- Row Level Security: the public website can read published content; only members of a salon can change it.

-- ---------------------------------------------------------------------------
-- Salons and who may manage them
-- ---------------------------------------------------------------------------

create table public.salons (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name        text not null,
  phone       text,
  whatsapp    text,
  email       text,
  street      text,
  postcode    text,
  city        text,
  instagram   text,
  timezone    text not null default 'Europe/Amsterdam',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table public.salon_members (
  salon_id    uuid not null references public.salons(id) on delete cascade,
  user_id     uuid not null references auth.users(id) on delete cascade,
  role        text not null default 'owner' check (role in ('owner', 'staff')),
  created_at  timestamptz not null default now(),
  primary key (salon_id, user_id)
);

create index salon_members_user_idx on public.salon_members(user_id);

-- True when the signed-in user belongs to the salon.
-- security definer so policies can call it without being blocked by salon_members' own policy.
create function public.is_salon_member(target_salon uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.salon_members m
    where m.salon_id = target_salon and m.user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_salon_member(uuid) from public;
grant execute on function public.is_salon_member(uuid) to anon, authenticated;

-- Keeps updated_at current.
create function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Photos (files live in the "photos" storage bucket, under <salon_id>/...)
-- ---------------------------------------------------------------------------

create table public.photos (
  id            uuid primary key default gen_random_uuid(),
  salon_id      uuid not null references public.salons(id) on delete cascade,
  storage_path  text not null unique,
  alt_nl        text not null default '',
  alt_en        text not null default '',
  slot          text,          -- where it shows on the site, e.g. 'home.hero' (see lib/photo-slots.ts); null = not used yet
  width         int,
  height        int,
  sort_order    int not null default 0,
  created_at    timestamptz not null default now(),
  unique (id, salon_id)
);

create index photos_salon_idx on public.photos(salon_id, slot, sort_order);

-- ---------------------------------------------------------------------------
-- Services (the cards on the home and services pages: braids, locs, weaves, cuts, colour, treatments)
-- ---------------------------------------------------------------------------

create table public.services (
  id            uuid primary key default gen_random_uuid(),
  salon_id      uuid not null references public.salons(id) on delete cascade,
  key           text not null check (key ~ '^[a-z0-9-]+$'),   -- used for page anchors and links, e.g. 'braids'
  name_nl       text not null,
  name_en       text not null,
  text_nl       text not null default '',
  text_en       text not null default '',
  photo_id      uuid,
  sort_order    int not null default 0,
  is_published  boolean not null default true,
  updated_at    timestamptz not null default now(),
  unique (salon_id, key),
  unique (id, salon_id),
  foreign key (photo_id, salon_id) references public.photos(id, salon_id) on delete set null (photo_id)
);

create trigger services_touch before update on public.services
  for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------------------
-- Price list: groups (e.g. "Women · Braids & locs") with items
-- ---------------------------------------------------------------------------

create table public.price_groups (
  id          uuid primary key default gen_random_uuid(),
  salon_id    uuid not null references public.salons(id) on delete cascade,
  audience    text not null check (audience in ('women', 'men', 'girls', 'boys')),
  name_nl     text not null,
  name_en     text not null,
  service_id  uuid,          -- optional "Details →" link to the service's page
  sort_order  int not null default 0,
  unique (id, salon_id),
  foreign key (service_id, salon_id) references public.services(id, salon_id) on delete set null (service_id)
);

create index price_groups_salon_idx on public.price_groups(salon_id, audience, sort_order);

create table public.price_items (
  id                uuid primary key default gen_random_uuid(),
  salon_id          uuid not null,
  group_id          uuid not null,
  name_nl           text not null,
  name_en           text not null,
  description_nl    text not null default '',          -- optional, shown on the service page (e.g. braid styles)
  description_en    text not null default '',
  service_id        uuid,                               -- which service card this price counts towards ("from €…")
  price_cents       int not null check (price_cents >= 0),
  is_from_price     boolean not null default true,   -- shown as "v.a. / from"
  duration_minutes  int check (duration_minutes is null or duration_minutes > 0),
  is_bookable       boolean not null default true,    -- offered in online booking (step 2)
  is_active         boolean not null default true,    -- hidden from the website when false
  sort_order        int not null default 0,
  updated_at        timestamptz not null default now(),
  foreign key (group_id, salon_id) references public.price_groups(id, salon_id) on delete cascade,
  foreign key (service_id, salon_id) references public.services(id, salon_id) on delete set null (service_id)
);

create index price_items_group_idx on public.price_items(group_id, sort_order);
create index price_items_salon_idx on public.price_items(salon_id);

create trigger price_items_touch before update on public.price_items
  for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------------------
-- Opening hours (weekday 1 = Monday … 7 = Sunday) and closures (holidays etc.)
-- ---------------------------------------------------------------------------

create table public.opening_hours (
  salon_id  uuid not null references public.salons(id) on delete cascade,
  weekday   smallint not null check (weekday between 1 and 7),
  status    text not null check (status in ('open', 'closed', 'on_request')),
  opens_at  time,
  closes_at time,
  primary key (salon_id, weekday),
  check (status <> 'open' or (opens_at is not null and closes_at is not null and closes_at > opens_at))
);

create table public.closures (
  id         uuid primary key default gen_random_uuid(),
  salon_id   uuid not null references public.salons(id) on delete cascade,
  starts_on  date not null,
  ends_on    date not null,
  note_nl    text not null default '',
  note_en    text not null default '',
  check (ends_on >= starts_on)
);

create index closures_salon_idx on public.closures(salon_id, starts_on);

-- ---------------------------------------------------------------------------
-- Editable page text. Which keys exist, and their default text, is defined in the app (lib/texts.ts).
-- ---------------------------------------------------------------------------

create table public.page_texts (
  salon_id    uuid not null references public.salons(id) on delete cascade,
  key         text not null,
  text_nl     text not null default '',
  text_en     text not null default '',
  updated_at  timestamptz not null default now(),
  primary key (salon_id, key)
);

create trigger page_texts_touch before update on public.page_texts
  for each row execute function public.touch_updated_at();

create trigger salons_touch before update on public.salons
  for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table public.salons         enable row level security;
alter table public.salon_members  enable row level security;
alter table public.photos         enable row level security;
alter table public.services       enable row level security;
alter table public.price_groups   enable row level security;
alter table public.price_items    enable row level security;
alter table public.opening_hours  enable row level security;
alter table public.closures       enable row level security;
alter table public.page_texts     enable row level security;

-- Salons: public contact details are readable by anyone; members may edit their own salon.
create policy "salons are public" on public.salons for select using (true);
create policy "members update salon" on public.salons for update
  using (public.is_salon_member(id)) with check (public.is_salon_member(id));

-- Members: a user may see their own memberships. Memberships are added by an admin in the SQL editor.
create policy "see own memberships" on public.salon_members for select
  using (user_id = (select auth.uid()));

-- Content that is always public once it exists.
create policy "photos are public" on public.photos for select using (true);
create policy "price groups are public" on public.price_groups for select using (true);
create policy "opening hours are public" on public.opening_hours for select using (true);
create policy "closures are public" on public.closures for select using (true);
create policy "page texts are public" on public.page_texts for select using (true);

-- Content with a published/active switch: public sees only what is switched on, members see everything.
create policy "published services are public" on public.services for select
  using (is_published or public.is_salon_member(salon_id));
create policy "active price items are public" on public.price_items for select
  using (is_active or public.is_salon_member(salon_id));

-- Members may insert, update and delete their own salon's content.
do $$
declare t text;
begin
  foreach t in array array['photos', 'services', 'price_groups', 'price_items', 'opening_hours', 'closures', 'page_texts']
  loop
    execute format(
      'create policy "members insert" on public.%I for insert with check (public.is_salon_member(salon_id))', t);
    execute format(
      'create policy "members update" on public.%I for update using (public.is_salon_member(salon_id)) with check (public.is_salon_member(salon_id))', t);
    execute format(
      'create policy "members delete" on public.%I for delete using (public.is_salon_member(salon_id))', t);
  end loop;
end $$;

grant select on all tables in schema public to anon, authenticated;
grant insert, update, delete on public.photos, public.services, public.price_groups, public.price_items,
  public.opening_hours, public.closures, public.page_texts to authenticated;
grant update on public.salons to authenticated;

-- ---------------------------------------------------------------------------
-- Photo storage: public bucket; files under <salon_id>/... may be changed by that salon's members.
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', true, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
on conflict (id) do nothing;

create policy "salon members upload photos" on storage.objects for insert to authenticated
  with check (
    bucket_id = 'photos'
    and exists (
      select 1 from public.salon_members m
      where m.user_id = (select auth.uid()) and m.salon_id::text = (storage.foldername(name))[1]
    )
  );

create policy "salon members change photos" on storage.objects for update to authenticated
  using (
    bucket_id = 'photos'
    and exists (
      select 1 from public.salon_members m
      where m.user_id = (select auth.uid()) and m.salon_id::text = (storage.foldername(name))[1]
    )
  );

create policy "salon members delete photos" on storage.objects for delete to authenticated
  using (
    bucket_id = 'photos'
    and exists (
      select 1 from public.salon_members m
      where m.user_id = (select auth.uid()) and m.salon_id::text = (storage.foldername(name))[1]
    )
  );
