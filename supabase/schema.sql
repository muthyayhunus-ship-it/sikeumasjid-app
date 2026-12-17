-- ============================================================================
-- Sistem Keuangan Masjid Modern — Masjid NUR AHDANIAH
-- Jalankan skrip ini di Supabase Dashboard -> SQL Editor -> New Query -> Run
-- ============================================================================

-- 1. Tabel Pemasukan
create table if not exists public.pemasukan (
  id uuid primary key default gen_random_uuid(),
  tanggal date not null,
  kategori text not null,
  nominal bigint not null check (nominal > 0),
  sumber text not null default '',
  keterangan text not null,
  dicatat_oleh text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists idx_pemasukan_tanggal on public.pemasukan (tanggal desc);

-- 2. Tabel Pengeluaran
create table if not exists public.pengeluaran (
  id uuid primary key default gen_random_uuid(),
  tanggal date not null,
  kategori text not null,
  nominal bigint not null check (nominal > 0),
  penerima text not null default '',
  keterangan text not null,
  dicatat_oleh text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists idx_pengeluaran_tanggal on public.pengeluaran (tanggal desc);

-- 3. Tabel Pengurus
create table if not exists public.pengurus (
  id uuid primary key default gen_random_uuid(),
  nama text not null,
  no_hp text not null unique,
  peran text not null check (peran in ('Bendahara', 'Takmir Masjid')),
  hak_akses text not null check (hak_akses in ('full', 'readonly')),
  kata_sandi text not null default '123456',
  created_at timestamptz not null default now()
);

-- 4. Aktifkan Row Level Security (RLS) & Policy Akses Aplikasi Web
alter table public.pemasukan enable row level security;
alter table public.pengeluaran enable row level security;
alter table public.pengurus enable row level security;

drop policy if exists "Akses penuh pemasukan untuk aplikasi" on public.pemasukan;
create policy "Akses penuh pemasukan untuk aplikasi"
  on public.pemasukan
  for all
  to anon, authenticated
  using (true)
  with check (true);

drop policy if exists "Akses penuh pengeluaran untuk aplikasi" on public.pengeluaran;
create policy "Akses penuh pengeluaran untuk aplikasi"
  on public.pengeluaran
  for all
  to anon, authenticated
  using (true)
  with check (true);

drop policy if exists "Akses penuh pengurus untuk aplikasi" on public.pengurus;
create policy "Akses penuh pengurus untuk aplikasi"
  on public.pengurus
  for all
  to anon, authenticated
  using (true)
  with check (true);

-- 5. Akun Pengurus Awal (agar bisa langsung login setelah membuat tabel)
insert into public.pengurus (nama, no_hp, peran, hak_akses, kata_sandi)
values
  ('H. Ahmad Fauzi', '081284501122', 'Bendahara', 'full', '123456')
on conflict (no_hp) do nothing;
