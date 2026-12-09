-- 20261209 (health sweep, LESSONS 9.49)
-- QT-EOD-DAILY's 21:10 UTC GitHub schedule started at 05:36 UTC on Dec 9
-- (12:36 AM New York) and, taking "today" as the session, filed an
-- after-close snapshot for Wednesday Dec 9 - a session that had not opened -
-- from overnight marks, and the risk step filed a Dec 9 risk row from it.
-- /paper showed both all morning. eod.py no longer snapshots before 16:00 ET;
-- this removes the two pre-open rows. Rows written by the 10-minute live
-- sync once the session opens (13:30 UTC onward) are not touched.
-- Idempotent.
delete from public.qt_risk_daily
 where d = '2026-12-09' and created_at < '2026-12-09 13:00:00+00';
delete from public.qt_nav_daily
 where d = '2026-12-09' and created_at < '2026-12-09 13:00:00+00';
