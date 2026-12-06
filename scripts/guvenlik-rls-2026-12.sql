-- Güvenlik düzeltmesi, Aralık 2026 (Supabase SQL Editor'da bir kez çalıştırılır).
-- Bulgular:
--   1) "Users can update own profile" her alanı serbest bırakıyordu:
--      üye kendi role alanını 'admin' yapabiliyordu.
--   2) "Profiles are viewable by everyone": bütün üyelerin e-postası herkese açıktı.
--   3) authors "auth read": yazar e-postaları herkese açıktı (yalnızca panel okuyor).

begin;

-- 1) Rol yalnızca SQL Editor'dan / servis anahtarıyla değişebilir.
--    Site üzerinden (anon ya da giriş yapmış üye) role alanı değiştirilemez.
create or replace function public.profiles_rol_koru()
returns trigger
language plpgsql
as $$
begin
  if new.role is distinct from old.role
     and coalesce(auth.role(), '') in ('anon', 'authenticated') then
    raise exception 'role alanı buradan değiştirilemez';
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_rol_koru on public.profiles;
create trigger profiles_rol_koru
  before update on public.profiles
  for each row execute function public.profiles_rol_koru();

-- 2) Profil yalnızca sahibine görünür. Admin kontrolleri ve üye paneli
--    kendi satırını okuduğu için çalışmaya devam eder.
drop policy if exists "Profiles are viewable by everyone" on public.profiles;
drop policy if exists "kendi profilini oku" on public.profiles;
create policy "kendi profilini oku" on public.profiles
  for select to authenticated
  using (auth.uid() = id);

-- Şampiyonluk tablosu için yalnızca kimlik + ad (e-posta, rol yok).
-- Görünüm sahibinin yetkisiyle çalışır, profiles RLS'ini bilerek aşar.
create or replace view public.uye_adlari as
  select id, full_name from public.profiles;
grant select on public.uye_adlari to anon, authenticated;

-- 3) Yazarlar tablosu yalnızca admine (mevcut "auth write" kuralı okumayı da kapsar).
drop policy if exists "auth read" on public.authors;

commit;

-- Kontrol: profiles ve authors için kalan kurallar
select tablename, policyname, cmd, roles
from pg_policies
where schemaname = 'public' and tablename in ('profiles', 'authors')
order by 1, 2;
