-- ============================================================================
-- Dapur Ummina Catering — Supabase Database Schema & Seed Data
-- Jalankan seluruh isi file ini di Supabase -> SQL Editor -> New Query -> Run
-- ============================================================================

-- 1. Tabel Paket Menu
create table if not exists public.packages (
  id text primary key,
  name text not null,
  category text not null,
  price text not null default 'Tanya Pricelist via WA',
  active boolean not null default true,
  items jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- 2. Tabel Galeri Foto
create table if not exists public.gallery (
  id text primary key,
  src text not null,
  category text not null,
  caption text not null,
  created_at timestamptz not null default now()
);

-- 3. Tabel Ulasan Pelanggan
create table if not exists public.reviews (
  id text primary key,
  author text not null,
  area text not null,
  quote text not null,
  created_at timestamptz not null default now()
);

-- 4. Tabel Pengaturan Profil & Kontak (1 baris id = 'main')
create table if not exists public.settings (
  id text primary key default 'main',
  brand_name text not null,
  whatsapp text not null,
  address text not null,
  maps_url text not null,
  coverage text not null,
  instagram text not null,
  facebook text not null,
  updated_at timestamptz not null default now()
);

-- ============================================================================
-- Grant Permissions & Row Level Security (RLS)
-- Pengunjung umum (anon) hanya bisa BACA (SELECT).
-- Hanya Admin yang sudah login (authenticated) bisa TAMBAH / EDIT / HAPUS.
-- ============================================================================
grant usage on schema public to anon, authenticated;
grant select on public.packages, public.gallery, public.reviews, public.settings to anon;
grant all on public.packages, public.gallery, public.reviews, public.settings to authenticated;

alter table public.packages enable row level security;
alter table public.gallery enable row level security;
alter table public.reviews enable row level security;
alter table public.settings enable row level security;

-- Public Read Policies
drop policy if exists "Public read packages" on public.packages;
drop policy if exists "Public read gallery" on public.gallery;
drop policy if exists "Public read reviews" on public.reviews;
drop policy if exists "Public read settings" on public.settings;

create policy "Public read packages" on public.packages for select using (true);
create policy "Public read gallery" on public.gallery for select using (true);
create policy "Public read reviews" on public.reviews for select using (true);
create policy "Public read settings" on public.settings for select using (true);

-- Authenticated Admin Write Policies
drop policy if exists "Admin write packages" on public.packages;
drop policy if exists "Admin write gallery" on public.gallery;
drop policy if exists "Admin write reviews" on public.reviews;
drop policy if exists "Admin write settings" on public.settings;

create policy "Admin write packages" on public.packages for all to authenticated using (true) with check (true);
create policy "Admin write gallery" on public.gallery for all to authenticated using (true) with check (true);
create policy "Admin write reviews" on public.reviews for all to authenticated using (true) with check (true);
create policy "Admin write settings" on public.settings for all to authenticated using (true) with check (true);

-- ============================================================================
-- Storage Bucket untuk Upload Foto Galeri
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('catering-images', 'catering-images', true)
on conflict (id) do nothing;

drop policy if exists "Public view catering images" on storage.objects;
drop policy if exists "Admin upload catering images" on storage.objects;
drop policy if exists "Admin delete catering images" on storage.objects;

create policy "Public view catering images"
on storage.objects for select
using (bucket_id = 'catering-images');

create policy "Admin upload catering images"
on storage.objects for insert to authenticated
with check (bucket_id = 'catering-images');

create policy "Admin delete catering images"
on storage.objects for delete to authenticated
using (bucket_id = 'catering-images');

-- ============================================================================
-- Data Awal (Seed Data) Dapur Ummina
-- ============================================================================
insert into public.settings (id, brand_name, whatsapp, address, maps_url, coverage, instagram, facebook)
values (
  'main',
  'Dapur Ummina Catering',
  '6287891882663',
  'Dukuh, Wijimulyo, Kec. Nanggulan, Kabupaten Kulon Progo, Daerah Istimewa Yogyakarta 55671',
  'https://maps.app.goo.gl/1tTE1MGL1gPx2cgSA',
  'Yogyakarta, Sleman & Kulon Progo',
  '@dapur.ummina',
  'Dapur Ummina'
)
on conflict (id) do nothing;

insert into public.reviews (id, author, area, quote) values
('rev-1', 'Pelanggan Rapat & Kantor', 'Area Depok, Sleman', 'Nasi box olahan ayam dan nasi liwetnya selalu jadi andalan kalau ada rapat di Sleman. Rasanya pas masakan rumahan, porsinya mengenyangkan.'),
('rev-2', 'Keluarga Acara Lamaran', 'Yogyakarta', 'Pesan paket hantaran pernikahan di Dapur Ummina isiannya penuh nampan, penataannya cantik, dan bisa pilih isian sesuai keinginan keluarga.'),
('rev-3', 'Pelanggan Syukuran', 'Area Kulon Progo', 'Tumpeng dan ater-ater ayamnya mantap banget untuk acara syukuran di Kulon Progo. Adminnya ramah diajak diskusi soal bujet.')
on conflict (id) do nothing;

insert into public.gallery (id, src, category, caption) values
('gal-1', 'assets/images/nasi-box-1.webp', 'Nasi Box', 'Nasi Box Ayam Goreng & Buah Jeruk — Dapur Ummina'),
('gal-2', 'assets/images/nasi-box-4.webp', 'Nasi Box', 'Nasi Box Ayam Kremes, Daun Pisang & Bihun — Dapur Ummina'),
('gal-3', 'assets/images/snack-box-1.webp', 'Snack Box', 'Snack Box Kue Basah & Camilan — Dapur Ummina'),
('gal-4', 'assets/images/snack-table-1.jpg', 'Snack Box', 'Prasmanan Snack, Brownies, Puding & Kue Tradisional — Dapur Ummina'),
('gal-5', 'assets/images/menu-tumpeng.jpg', 'Tumpeng', 'Tumpeng Kuning Tradisional — Dapur Ummina'),
('gal-6', 'assets/images/tumpeng-ulang-tahun.jpg', 'Tumpeng', 'Tumpeng Tasyakuran Ulang Tahun — Dapur Ummina'),
('gal-7', 'assets/images/prasmanan-1.jpg', 'Prasmanan', 'Prasmanan Pernikahan & Acara Lengkap — Dapur Ummina'),
('gal-8', 'assets/images/prasmanan-3.jpg', 'Prasmanan', 'Rendang Daging Sapi Spesial — Dapur Ummina')
on conflict (id) do nothing;

insert into public.packages (id, name, category, price, active, items) values
('pkg-1', 'MENU PAKET A', 'Nasi Box & Harian', 'Tanya Pricelist via WA', true, '["Nasi Putih Pulen","Ayam Goreng Kremes / Ungkep","Orek Tempe & Tahu","Oseng Buncis / Sayur Segar","Sambal Terasi & Kerupuk"]'::jsonb),
('pkg-2', 'MENU PAKET B', 'Nasi Box & Harian', 'Tanya Pricelist via WA', true, '["Nasi Putih Pulen","Ayam Bakar / Ayam Bacem","Mie Goreng Jawa","Lalapan Segar","Sambal Bajak & Kerupuk"]'::jsonb),
('pkg-3', 'SNACK PAKET HEMAT', 'Snack Box', 'Tanya Pricelist via WA', true, '["1 Kue Basah Manis (Kue Lumpur / Bolu Kukus)","1 Gorengan Gurih (Risoles / Pastel)","1 Kue Tradisional (Lemper / Nagasari)","Air Mineral Gelas"]'::jsonb),
('pkg-4', 'TUMPENG KUNING 10–15 PORSI', 'Tumpeng & Ingkung', 'Tanya Pricelist via WA', true, '["Nasi Kuning Gurih Bentuk Kerucut","Ayam Goreng Lengkuas / Ayam Bakar","Perkedel Kentang & Telur Balado","Urap Sayur, Sambal & Hiasan Tampah"]'::jsonb),
('pkg-5', 'HANTARAN PERNIKAHAN', 'Hantaran & Prasmanan', 'Mulai Rp 1 Jutaan (Full Nampan)', true, '["Paket Hantaran Calon Pengantin","Isian Penuh Nampan & Tertata Cantik","Bebas Pilih Isian Masakan / Kue","Siap Serah Terima untuk Keluarga"]'::jsonb),
('pkg-6', 'Senin', 'Paket Harian', 'Tanya Pricelist via WA', true, '["Nasi Putih Pulen","Ayam Goreng Kremes","Oseng Buncis Wortel","Tempe / Tahu Bacem & Sambal"]'::jsonb)
on conflict (id) do nothing;
