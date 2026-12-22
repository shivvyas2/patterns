-- One row per signed-in user: their whole progress as one JSON document (the same shape as an export file).
-- user_id is the "sub" of the user's Neon Auth token; only api/progress.js reads or writes this table.
create table if not exists progress (
  user_id    text primary key,
  data       jsonb not null,
  version    bigint not null default 1,  -- +1 on every save; a save must name the version it read
  updated_at timestamptz not null default now()
);
alter table progress add column if not exists version bigint not null default 1;
