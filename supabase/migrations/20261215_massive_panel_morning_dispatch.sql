-- 2026-12-15 (health sweep). The full price panel for Dec 14 had not landed by
-- 06:05 ET on Dec 15: GitHub had not started ONE of MASSIVE-DAILY's scheduled
-- runs since Monday's close. The only run the database starts itself is the
-- 22:30 UTC one, which is hours before the vendor publishes the full session.
-- This is the same backstop the tape has (market_tape_morning_dispatch):
-- guarded on the data, so it does nothing once the panel is in.
create or replace function public.massive_panel_morning_dispatch()
returns text
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  ny_today date := (now() at time zone 'America/New_York')::date;
  want date;
  n integer;
  tok text;
begin
  -- previous weekday in New York (an exchange holiday costs one harmless run)
  want := ny_today - case extract(isodow from ny_today)::int when 1 then 3 when 7 then 2 else 1 end;
  select count(*) into n from prices_eod where trade_date = want;
  if n >= 5000 then
    return format('not needed: %s holds %s rows', want, n);
  end if;
  select decrypted_secret into tok from vault.decrypted_secrets
   where name = 'TRIAGE_WEBHOOK_TOKEN' limit 1;
  if tok is null then
    raise warning 'massive_panel_morning_dispatch: TRIAGE_WEBHOOK_TOKEN missing';
    return 'skipped: token missing';
  end if;
  perform net.http_post(
    url := 'https://yqaqqzseepebrocgibcw.supabase.co/functions/v1/trigger-workflow',
    headers := jsonb_build_object('Content-Type', 'application/json',
                                  'Authorization', 'Bearer ' || tok),
    body := '{"workflow":"MASSIVE-DAILY.yml"}'::jsonb,
    timeout_milliseconds := 25000);
  return format('dispatched MASSIVE-DAILY: %s holds %s rows', want, n);
end $function$;

revoke all on function public.massive_panel_morning_dispatch() from public, anon, authenticated;

select cron.schedule('massive-panel-morning-0710utc', '10 7 * * 2-6', 'select massive_panel_morning_dispatch()');
select cron.schedule('massive-panel-morning-0840utc', '40 8 * * 2-6', 'select massive_panel_morning_dispatch()');
select cron.schedule('massive-panel-morning-1010utc', '10 10 * * 2-6', 'select massive_panel_morning_dispatch()');
