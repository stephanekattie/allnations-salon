-- Starting data for All Nations Kapsalon, generated from lib/content.ts by scripts/generate-seed.ts.
-- Run once in the Supabase SQL Editor, after migrations/0001_initial.sql.
-- Safe to re-run: it does nothing if the salon already exists.
-- Text in [square brackets] is draft text for Mariam to check.

do $$
declare
  s uuid;
  g uuid;
  svc jsonb := '{}'::jsonb;
  sid uuid;
begin
  if exists (select 1 from public.salons where slug = 'all-nations') then
    raise notice 'Salon all-nations already exists, skipping seed.';
    return;
  end if;

  insert into public.salons (slug, name, phone, whatsapp, email, street, postcode, city, instagram)
  values ('all-nations', 'All Nations Kapsalon', '06 87 43 11 18', '06 87 43 11 18', 'allnationskapsalon@gmail.com',
          'Lange Mare 42', '2312 GS', 'Leiden', null)
  returning id into s;

  -- Opening hours
  insert into public.opening_hours (salon_id, weekday, status, opens_at, closes_at) values
    (s, 1, 'on_request', null, null),
    (s, 2, 'open', '11:00', '19:00'),
    (s, 3, 'closed', null, null),
    (s, 4, 'open', '11:00', '21:00'),
    (s, 5, 'open', '11:00', '19:00'),
    (s, 6, 'open', '10:00', '18:00'),
    (s, 7, 'open', '10:00', '18:00');

  -- Services
  insert into public.services (salon_id, key, name_nl, name_en, text_nl, text_en, sort_order)
  values (s, 'braids', 'Vlechten & cornrows', 'Braids & cornrows', '[Knotless braids, crochet braids, cornrows en twists, met eigen of nephaar.]', '[Knotless braids, crochet braids, cornrows and twists, with your own hair or extensions.]', 0) returning id into sid;
  svc := svc || jsonb_build_object('braids', sid);
  insert into public.services (salon_id, key, name_nl, name_en, text_nl, text_en, sort_order)
  values (s, 'locs', 'Dreadlocks', 'Dreadlocks', '[Nieuwe locs zetten en bestaande locs onderhouden.]', '[Starting new locs and maintaining existing ones.]', 1) returning id into sid;
  svc := svc || jsonb_build_object('locs', sid);
  insert into public.services (salon_id, key, name_nl, name_en, text_nl, text_en, sort_order)
  values (s, 'weaves', 'Weaves & pruiken', 'Weaves & wigs', '[Weaves per baan of het hele hoofd, lace wigs plakken en pruiken op maat.]', '[Weaves per track or full head, lace wig installs and custom wigs.]', 2) returning id into sid;
  svc := svc || jsonb_build_object('weaves', sid);
  insert into public.services (salon_id, key, name_nl, name_en, text_nl, text_en, sort_order)
  values (s, 'cuts', 'Knippen & baard', 'Cuts & beards', '[Knippen, wassen en föhnen voor dames en heren, contouren en baard trimmen.]', '[Cuts, washing and blow-drys for women and men, line-ups and beard trims.]', 3) returning id into sid;
  svc := svc || jsonb_build_object('cuts', sid);
  insert into public.services (salon_id, key, name_nl, name_en, text_nl, text_en, sort_order)
  values (s, 'colour', 'Kleuren & highlights', 'Colour & highlights', '[Verven, spoelingen, highlights en permanent, voor kort en lang haar.]', '[Colouring, rinses, highlights and perms, for short and long hair.]', 4) returning id into sid;
  svc := svc || jsonb_build_object('colour', sid);
  insert into public.services (salon_id, key, name_nl, name_en, text_nl, text_en, sort_order)
  values (s, 'treatments', 'Behandelingen', 'Treatments', '[Olie- en vitaminebehandelingen en ontkroezen, voor gezond en sterk haar.]', '[Oil and vitamin treatments and relaxing, for healthy, strong hair.]', 5) returning id into sid;
  svc := svc || jsonb_build_object('treatments', sid);

  -- Price list
  insert into public.price_groups (salon_id, audience, name_nl, name_en, service_id, sort_order)
  values (s, 'women', 'Knippen & stylen', 'Cuts & styling', null, 0) returning id into g;
  insert into public.price_items (salon_id, group_id, service_id, name_nl, name_en, description_nl, description_en, price_cents, sort_order) values
    (s, g, (svc->>'cuts')::uuid, 'Knippen', 'Cut', '', '', 4250, 0),
    (s, g, (svc->>'cuts')::uuid, 'Wassen', 'Wash', '', '', 1750, 1),
    (s, g, (svc->>'cuts')::uuid, 'Drogen', 'Dry', '', '', 1750, 2),
    (s, g, (svc->>'cuts')::uuid, 'Spijken', 'Spijken [?]', '', '', 1750, 3),
    (s, g, (svc->>'cuts')::uuid, 'Föhnen', 'Blow-dry', '', '', 8000, 4),
    (s, g, (svc->>'cuts')::uuid, 'Tangen', 'Curling / straightening iron', '', '', 6250, 5);

  insert into public.price_groups (salon_id, audience, name_nl, name_en, service_id, sort_order)
  values (s, 'women', 'Vlechten & locs', 'Braids & locs', (svc->>'braids')::uuid, 1) returning id into g;
  insert into public.price_items (salon_id, group_id, service_id, name_nl, name_en, description_nl, description_en, price_cents, sort_order) values
    (s, g, (svc->>'braids')::uuid, 'Cornrows (eigen haar)', 'Cornrows (own hair)', '[Strakke vlechten plat op het hoofd, in rechte lijnen of in een patroon. In je eigen haar, ideaal als beschermende stijl.]', '[Neat braids flat against the scalp, in straight lines or a pattern. In your own hair, ideal as a protective style.]', 8500, 0),
    (s, g, (svc->>'braids')::uuid, 'Twisten', 'Twists', '[Twee strengen om elkaar gedraaid. Een zachte, lichte stijl die je haar rust geeft en mooi uitgroeit.]', '[Two strands twisted around each other. A soft, light style that gives your hair a rest and grows out nicely.]', 13000, 1),
    (s, g, (svc->>'braids')::uuid, 'Crochet braids', 'Crochet braids', '[Extensions worden met een haaknaald aan cornrows bevestigd. Snel klaar, veel volume en veel stijlen mogelijk.]', '[Extensions are attached to cornrows with a crochet hook. Quick to do, lots of volume and many styles possible.]', 18000, 2),
    (s, g, (svc->>'braids')::uuid, 'Vlechten met nephaar', 'Braids with extensions', '[Klassieke box braids met extensions voor extra lengte en volume, in de dikte en lengte die jij kiest.]', '[Classic box braids with extensions for extra length and volume, in the thickness and length you choose.]', 18000, 3),
    (s, g, (svc->>'locs')::uuid, 'Dreadlocks', 'Dreadlocks', '', '', 18000, 4),
    (s, g, (svc->>'braids')::uuid, 'Knotless braids', 'Knotless braids', '[Vlechten zonder knoop aan de basis. Lichter, natuurlijker en minder spanning op je hoofdhuid.]', '[Braids without a knot at the base. Lighter, more natural and less tension on your scalp.]', 28000, 5);

  insert into public.price_groups (salon_id, audience, name_nl, name_en, service_id, sort_order)
  values (s, 'women', 'Weaves & pruiken', 'Weaves & wigs', null, 2) returning id into g;
  insert into public.price_items (salon_id, group_id, service_id, name_nl, name_en, description_nl, description_en, price_cents, sort_order) values
    (s, g, (svc->>'weaves')::uuid, 'Weaven per baan', 'Weave per track', '', '', 4500, 0),
    (s, g, (svc->>'weaves')::uuid, 'Lace wig plakken', 'Lace wig install', '', '', 12000, 1),
    (s, g, (svc->>'weaves')::uuid, 'Weave hele hoofd', 'Full-head weave', '', '', 18000, 2),
    (s, g, (svc->>'weaves')::uuid, 'Pruik maken', 'Custom wig', '', '', 28000, 3);

  insert into public.price_groups (salon_id, audience, name_nl, name_en, service_id, sort_order)
  values (s, 'women', 'Kleuren & permanent', 'Colour & perms', null, 3) returning id into g;
  insert into public.price_items (salon_id, group_id, service_id, name_nl, name_en, description_nl, description_en, price_cents, sort_order) values
    (s, g, (svc->>'colour')::uuid, 'Verven kort haar', 'Colour, short hair', '', '', 6250, 0),
    (s, g, (svc->>'colour')::uuid, 'Spoeling', 'Colour rinse', '', '', 8000, 1),
    (s, g, (svc->>'colour')::uuid, 'Highlights', 'Highlights', '', '', 8000, 2),
    (s, g, (svc->>'colour')::uuid, 'Verven lang haar', 'Colour, long hair', '', '', 13000, 3),
    (s, g, (svc->>'colour')::uuid, 'Permanent', 'Perm', '', '', 18000, 4);

  insert into public.price_groups (salon_id, audience, name_nl, name_en, service_id, sort_order)
  values (s, 'women', 'Behandelingen', 'Treatments', null, 4) returning id into g;
  insert into public.price_items (salon_id, group_id, service_id, name_nl, name_en, description_nl, description_en, price_cents, sort_order) values
    (s, g, (svc->>'treatments')::uuid, 'Oliebehandeling', 'Oil treatment', '', '', 6250, 0),
    (s, g, (svc->>'treatments')::uuid, 'Vitaminebehandeling', 'Vitamin treatment', '', '', 6250, 1),
    (s, g, (svc->>'treatments')::uuid, 'Ontkroezen', 'Relaxer', '', '', 13000, 2);

  insert into public.price_groups (salon_id, audience, name_nl, name_en, service_id, sort_order)
  values (s, 'men', 'Heren', 'Men', null, 0) returning id into g;
  insert into public.price_items (salon_id, group_id, service_id, name_nl, name_en, description_nl, description_en, price_cents, sort_order) values
    (s, g, (svc->>'cuts')::uuid, 'Wassen', 'Wash', '', '', 1750, 0),
    (s, g, (svc->>'cuts')::uuid, 'Drogen', 'Dry', '', '', 1750, 1),
    (s, g, (svc->>'cuts')::uuid, 'Baard trimmen / model', 'Beard trim / shape', '', '', 1750, 2),
    (s, g, (svc->>'cuts')::uuid, 'Contouren', 'Line-up', '', '', 2000, 3),
    (s, g, (svc->>'cuts')::uuid, 'Knippen', 'Cut', '', '', 3250, 4),
    (s, g, (svc->>'colour')::uuid, 'Verven', 'Colour', '', '', 4250, 5);

  insert into public.price_groups (salon_id, audience, name_nl, name_en, service_id, sort_order)
  values (s, 'girls', 'Meisjes', 'Girls', null, 0) returning id into g;
  insert into public.price_items (salon_id, group_id, service_id, name_nl, name_en, description_nl, description_en, price_cents, sort_order) values
    (s, g, null, 'Wassen', 'Wash', '', '', 1250, 0),
    (s, g, null, 'Drogen', 'Dry', '', '', 1250, 1),
    (s, g, null, 'Knippen t/m 10 jaar', 'Cut up to age 10', '', '', 2750, 2),
    (s, g, null, 'Knippen 11 t/m 17 jaar', 'Cut ages 11–17', '', '', 3250, 3),
    (s, g, (svc->>'braids')::uuid, 'Cornrows (eigen haar)', 'Cornrows (own hair)', '', '', 7500, 4),
    (s, g, (svc->>'braids')::uuid, 'Twisten (eigen haar)', 'Twists (own hair)', '', '', 13000, 5);

  insert into public.price_groups (salon_id, audience, name_nl, name_en, service_id, sort_order)
  values (s, 'boys', 'Jongens', 'Boys', null, 0) returning id into g;
  insert into public.price_items (salon_id, group_id, service_id, name_nl, name_en, description_nl, description_en, price_cents, sort_order) values
    (s, g, null, 'Wassen', 'Wash', '', '', 500, 0),
    (s, g, null, 'Drogen', 'Dry', '', '', 500, 1),
    (s, g, null, 'Knippen t/m 10 jaar', 'Cut up to age 10', '', '', 2000, 2),
    (s, g, null, 'Knippen 11 t/m 17 jaar', 'Cut ages 11–17', '', '', 2500, 3),
    (s, g, (svc->>'braids')::uuid, 'Cornrows (eigen haar)', 'Cornrows (own hair)', '', '', 6000, 4),
    (s, g, (svc->>'braids')::uuid, 'Twisten (eigen haar)', 'Twists (own hair)', '', '', 7000, 5);
end $$;
