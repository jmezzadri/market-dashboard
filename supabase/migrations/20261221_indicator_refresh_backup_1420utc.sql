-- 2026-12-21 (weekly check): GitHub again ran none of the daytime
-- INDICATOR-REFRESH crons on Monday (10:00, 14:15, 15:15 UTC). The pg_cron
-- backups fired at 11:05 UTC (6:05 AM ET, before FRED posts Friday's ICE
-- credit spreads) and 15:30 UTC, so credit sat on Thursday's close beside
-- rates on Friday's until 10:31 AM ET. One more backup at 14:20 UTC
-- (9:20 AM ET in winter), after FRED's morning posting.
do $$
declare cmd text := $c$
    SELECT net.http_post(
      url := 'https://yqaqqzseepebrocgibcw.supabase.co/functions/v1/trigger-workflow',
      headers := jsonb_build_object(
        'Content-Type', 'application/json',
        'Authorization', 'Bearer ' || (SELECT decrypted_secret FROM vault.decrypted_secrets WHERE name = 'TRIAGE_WEBHOOK_TOKEN' LIMIT 1)
      ),
      body := '{"workflow":"INDICATOR-REFRESH_7AM_WEEKDAYS.yml"}'::jsonb
    ) AS request_id
  $c$;
begin
  perform cron.unschedule(jobname) from cron.job where jobname = 'indicator-refresh-backup-1420utc';
  perform cron.schedule('indicator-refresh-backup-1420utc', '20 14 * * 1-5', cmd);
end $$;
