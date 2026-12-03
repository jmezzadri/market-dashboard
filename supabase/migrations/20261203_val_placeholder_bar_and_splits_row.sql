-- 20261203 (health sweep, LESSONS 4.62)
-- 1) Valaris (VAL) stopped trading on 2026-12-01 when Transocean's takeover
--    closed. The same-day fetch stored Yahoo's placeholder bar for that day
--    (volume 0, open = high = low = close = the Nov 30 close) as a close.
--    eod-same-day v7 no longer writes such bars; this removes the one stored.
delete from public.prices_eod
 where ticker = 'VAL' and trade_date = '2026-12-01'
   and source = 'yahoo-sameday' and volume = 0;

-- 2) The massive-splits health row is graded like its siblings (source
--    'massive': the 30-minute checker reads the run record, else the table's
--    newest ingest). Idempotent.
update public.pipeline_health
   set source = 'massive'
 where indicator_id = 'massive-splits' and source is distinct from 'massive';
