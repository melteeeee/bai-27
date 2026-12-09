-- Chạy trong Supabase > SQL Editor (một lần).
-- Bảng nhận sự kiện tương tác từ trang bài học.
-- Ẩn danh: không có họ tên, email, lớp, trường.

create table if not exists public.events (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  client_ts   timestamptz,
  sid         text not null check (char_length(sid) between 8 and 64),
  lesson      text not null check (char_length(lesson) <= 80),
  step        int,
  event       text not null check (char_length(event) <= 40),
  device      text check (char_length(device) <= 16),
  data        jsonb not null default '{}'::jsonb check (pg_column_size(data) <= 4000)
);

create index if not exists events_lesson_event_time
  on public.events (lesson, event, created_at);

-- Bật RLS. Người dùng ẩn danh (anon key) chỉ được INSERT, không đọc, sửa, xoá.
alter table public.events enable row level security;

drop policy if exists "anon can insert events" on public.events;
create policy "anon can insert events"
  on public.events
  for insert
  to anon
  with check (true);

revoke all on public.events from anon, authenticated;
grant insert on public.events to anon;
grant usage, select on sequence public.events_id_seq to anon;
