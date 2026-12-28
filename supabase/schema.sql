grant usage on schema public to anon, authenticated;
grant select on table public.sessions to anon, authenticated;
grant select, insert, update, delete on table public.bookings to authenticated;
grant usage, select on all sequences in schema public to anon, authenticated;