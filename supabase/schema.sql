-- Quiz leaderboard. Run once in the Supabase SQL editor.
create table public.quiz_scores (
  id bigint generated always as identity primary key,
  nickname text not null check (
    char_length(nickname) between 2 and 20
    and nickname = btrim(nickname)
    and nickname ~ '^[[:alnum:] _-]+$'
  ),
  score smallint not null check (score between 0 and 7),
  created_at timestamptz not null default now()
);

alter table public.quiz_scores enable row level security;

-- Least privilege: visitors can read, and insert only a nickname and a score.
revoke all on public.quiz_scores from anon, authenticated;
grant select on public.quiz_scores to anon;
grant insert (nickname, score) on public.quiz_scores to anon;

create policy "scores are readable" on public.quiz_scores for select to anon using (true);
create policy "visitors can add a score" on public.quiz_scores for insert to anon with check (true);

create index quiz_scores_ranking on public.quiz_scores (score desc, created_at);
