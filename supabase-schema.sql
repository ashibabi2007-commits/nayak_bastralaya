-- Run this in Supabase SQL Editor
create extension if not exists "uuid-ossp";

create table if not exists products (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  description text not null default '',
  price numeric(10,2) not null default 0,
  category text not null default 'Saree',
  material text default '',
  color text default '',
  stock integer not null default 1,
  image_url text,
  featured boolean not null default false,
  created_at timestamptz default now()
);

create table if not exists orders (
  id uuid primary key default uuid_generate_v4(),
  customer_name text not null,
  phone text not null,
  address text not null,
  transaction_id text,
  total numeric(10,2) not null,
  items jsonb not null,
  status text not null default 'Payment verification pending',
  created_at timestamptz default now()
);

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

-- Keep RLS enabled; server API uses service_role key.
alter table products enable row level security;
alter table orders enable row level security;
