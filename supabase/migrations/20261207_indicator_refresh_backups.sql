-- 2026-12-07 (weekly check NF20): GitHub dropped all three daytime INDICATOR-REFRESH
-- crons (10:00, 14:15, 15:15 UTC) on Monday; only the 11:05 pg_cron backup ran, so
-- Friday's HY/IG OAS (on FRED by mid-morning) and the Treasury curve stayed at
-- Thursday on the tape all day. Two more pg_cron backups on a different scheduler
-- (LESSONS 5.2): mid-day for FRED's T+1 credit series, evening (5:40 PM ET) after the Fed's H.15 posts on FRED, the backstop for a late Treasury curve.
-- A dispatch while another run is in flight queues behind it (concurrency group,
-- cancel-in-progress false), so a double fire costs one extra short run.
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
  perform cron.unschedule(jobname) from cron.job where jobname in ('indicator-refresh-backup-1530utc','indicator-refresh-backup-2240utc');
  perform cron.schedule('indicator-refresh-backup-1530utc', '30 15 * * 1-5', cmd);
  perform cron.schedule('indicator-refresh-backup-2240utc', '40 22 * * 1-5', cmd);
end $$;
