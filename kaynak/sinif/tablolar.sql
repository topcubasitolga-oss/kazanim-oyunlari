-- Sınıf modu: sunucu sürümü için tablo taslağı (PostgreSQL / Supabase).
-- UYGULANMADI, DENENMEDİ. Deneme sürümünde kayıtlar tek cihazda durur (sinif.js, localStorage "ko-sinif").
-- Bu taslak, öğretmenin telefonu ile öğrencilerin tabletleri arasında çalışacak sürümün veri düzenidir; alanlar sinif.js ile aynıdır.
--
-- Kim neyi görür:
--   Öğretmen  kendi hesabıyla girer; yalnızca kendi sınıflarını, öğrencilerini, gönderdiği bölümleri ve sonuçlarını görür.
--   Okul      kurumun yöneticisi, o kuruma bağlı bütün sınıfları yalnızca okur.
--   Öğrenci   hesap açmaz. Sınıf koduyla girer, listeden adını seçer; sonuç yazması sonuc_yaz() işleviyle olur.
-- Öğrenciden tutulan tek kişisel veri, öğretmenin yazdığı addır (ad ve soyadının ilk harfi yeterlidir).

create table kurum (
  id        uuid primary key default gen_random_uuid(),
  ad        text not null check (char_length(ad) between 2 and 80),
  kod       text not null unique,
  yonetici  uuid not null references auth.users (id),
  t         timestamptz not null default now()
);

create table sinif (
  id        uuid primary key default gen_random_uuid(),
  ad        text not null check (char_length(ad) between 1 and 40),
  duzey     smallint not null check (duzey between 1 and 4),
  kod       text not null unique check (kod ~ '^[BCDFGHKLMNPRSTVYZ]{3}[2-9]{3}$'),
  kurum     uuid references kurum (id) on delete set null,
  ogretmen  uuid not null references auth.users (id),
  kilit     boolean not null default false,   -- yalnızca gönderilen bölümler açık
  siralama  boolean not null default true,    -- öğrenciler sıralamayı görsün
  t         timestamptz not null default now()
);

create table ogrenci (
  id     uuid primary key default gen_random_uuid(),
  sinif  uuid not null references sinif (id) on delete cascade,
  ad     text not null check (char_length(ad) between 1 and 40),
  kisi   text not null default 'tavus',
  unique (sinif, ad)
);

create table gorev (
  id     uuid primary key default gen_random_uuid(),
  sinif  uuid not null references sinif (id) on delete cascade,
  key    text not null,              -- öğrenme çıktısının anahtarı (ör. HB.2.2.1)
  ders   text not null,
  tur    text,                       -- soru türü; boşsa öğrenci seçer
  oyun   text,                       -- şablon; boşsa öğrenci seçer
  ogr    uuid[],                     -- boşsa bütün sınıf, doluysa yalnızca bu öğrenciler
  bitis  timestamptz,                -- son gün
  acik   boolean not null default true,
  t      timestamptz not null default now(),
  kt     timestamptz                 -- kapatıldığı an
);

create table sonuc (
  id     bigint generated always as identity primary key,
  ogr    uuid not null references ogrenci (id) on delete cascade,
  sinif  uuid not null references sinif (id) on delete cascade,
  key    text not null,
  ders   text not null,
  oyun   text not null,
  tur    text,
  d      smallint not null check (d >= 0),         -- doğru
  n      smallint not null check (n >= d),         -- sorulan
  y      smallint not null check (y between 0 and 3),   -- yıldız
  olc    boolean not null default true,            -- doğruluk ölçen oyun mu (hafıza, kart, anlat ölçmez)
  kume   jsonb,                                    -- düzey kümelerine göre doğru ve sorulan
  bag    jsonb,                                    -- bağlam temelli sorularda doğru ve sorulan
  gorev  uuid references gorev (id) on delete set null,
  t      timestamptz not null default now()
);
create index sonuc_sinif_t on sonuc (sinif, t desc);
create index sonuc_ogr_key on sonuc (ogr, key);
create index gorev_sinif on gorev (sinif) where acik;

alter table kurum   enable row level security;
alter table sinif   enable row level security;
alter table ogrenci enable row level security;
alter table gorev   enable row level security;
alter table sonuc   enable row level security;

create policy kurum_yonetici on kurum for all using (yonetici = auth.uid()) with check (yonetici = auth.uid());
create policy sinif_ogretmen on sinif for all using (ogretmen = auth.uid()) with check (ogretmen = auth.uid());
create policy sinif_okul on sinif for select using (exists (select 1 from kurum k where k.id = sinif.kurum and k.yonetici = auth.uid()));
create policy ogrenci_ogretmen on ogrenci for all
  using (exists (select 1 from sinif s where s.id = ogrenci.sinif and s.ogretmen = auth.uid()))
  with check (exists (select 1 from sinif s where s.id = ogrenci.sinif and s.ogretmen = auth.uid()));
create policy gorev_ogretmen on gorev for all
  using (exists (select 1 from sinif s where s.id = gorev.sinif and s.ogretmen = auth.uid()))
  with check (exists (select 1 from sinif s where s.id = gorev.sinif and s.ogretmen = auth.uid()));
create policy sonuc_ogretmen on sonuc for select
  using (exists (select 1 from sinif s where s.id = sonuc.sinif and s.ogretmen = auth.uid()));
create policy sonuc_okul on sonuc for select
  using (exists (select 1 from sinif s join kurum k on k.id = s.kurum where s.id = sonuc.sinif and k.yonetici = auth.uid()));

-- Öğrenci girişi: hesap yok. Sınıf koduyla yalnızca o sınıfın adı, ayarları, öğrenci adları ve açık bölümleri okunur.
create function sinif_ac(p_kod text) returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'sinif', jsonb_build_object('id', s.id, 'ad', s.ad, 'duzey', s.duzey, 'kilit', s.kilit, 'siralama', s.siralama),
    'ogrenciler', coalesce((select jsonb_agg(jsonb_build_object('id', o.id, 'ad', o.ad, 'kisi', o.kisi) order by o.ad) from ogrenci o where o.sinif = s.id), '[]'::jsonb),
    'gorevler', coalesce((select jsonb_agg(to_jsonb(g) order by g.t) from gorev g where g.sinif = s.id and g.acik and (g.bitis is null or g.bitis > now())), '[]'::jsonb))
  from sinif s where s.kod = upper(p_kod);
$$;

-- Sonuç yazma: öğrenci o sınıfın öğrencisi olmalı. Dakikada en çok 6 kayıt (bir oyun en az birkaç dakika sürer).
create function sonuc_yaz(p_kod text, p_ogr uuid, p_key text, p_ders text, p_oyun text, p_tur text, p_d int, p_n int, p_y int, p_olc boolean, p_kume jsonb, p_bag jsonb, p_gorev uuid)
returns bigint language plpgsql security definer set search_path = public as $$
declare v_sinif uuid; v_id bigint;
begin
  select s.id into v_sinif from sinif s join ogrenci o on o.sinif = s.id where s.kod = upper(p_kod) and o.id = p_ogr;
  if v_sinif is null then raise exception 'sınıf ya da öğrenci bulunamadı'; end if;
  if (select count(*) from sonuc where ogr = p_ogr and t > now() - interval '1 minute') >= 6 then raise exception 'çok sık'; end if;
  insert into sonuc (ogr, sinif, key, ders, oyun, tur, d, n, y, olc, kume, bag, gorev)
    values (p_ogr, v_sinif, left(p_key, 40), left(p_ders, 20), left(p_oyun, 20), left(p_tur, 4), p_d, p_n, p_y, p_olc, p_kume, p_bag,
            (select g.id from gorev g where g.id = p_gorev and g.sinif = v_sinif))
    returning id into v_id;
  return v_id;
end $$;

revoke all on function sinif_ac(text) from public;
revoke all on function sonuc_yaz(text, uuid, text, text, text, text, int, int, int, boolean, jsonb, jsonb, uuid) from public;
grant execute on function sinif_ac(text) to anon, authenticated;
grant execute on function sonuc_yaz(text, uuid, text, text, text, text, int, int, int, boolean, jsonb, jsonb, uuid) to anon, authenticated;
