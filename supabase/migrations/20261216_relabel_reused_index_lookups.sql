-- 2026-12-16 (health sweep, LESSONS 4.74). relabel_reused_ticker_rows() read
-- every price row of ~2,000 recent listings to find the few with rows from an
-- earlier company. After a cold cache that took longer than the service role's
-- 120 seconds, so MASSIVE-DAILY went red on Dec 15 and 16 and its two later
-- steps (paper-book risk, Watchlist facts) were skipped. Same rule, but the two
-- dates are read from the (ticker, trade_date) index: 3 seconds. Rows are only
-- counted for the symbols that match.
create or replace function public.relabel_reused_ticker_rows()
returns integer
language plpgsql
security definer
set search_path to 'public'
as $function$
declare r record; n integer := 0; k integer; n_old integer;
begin
  for r in
    select t.ticker, t.list_date
      from ticker_reference t
      cross join lateral (select max(p.trade_date) as d from prices_eod p
                           where p.ticker = t.ticker and p.trade_date <  t.list_date - 5) o
      cross join lateral (select min(p.trade_date) as d from prices_eod p
                           where p.ticker = t.ticker and p.trade_date >= t.list_date - 5) f
     where t.list_date >= current_date - 365
       and o.d is not null and f.d is not null
       and f.d - o.d >= 30 and f.d <= t.list_date + 10
  loop
    select count(*) into n_old from prices_eod p
     where p.ticker = r.ticker and p.trade_date < r.list_date - 5;
    if n_old > 1000 then
      raise notice '% : % rows before its % listing - check for a symbol change', r.ticker, n_old, r.list_date;
      continue;
    end if;
    update prices_eod p set ticker = r.ticker || '_old'
     where p.ticker = r.ticker and p.trade_date < r.list_date - 5
       and not exists (select 1 from prices_eod e where e.ticker = r.ticker || '_old' and e.trade_date = p.trade_date);
    get diagnostics k = row_count;
    n := n + k;
  end loop;
  return n;
end $function$;
revoke all on function public.relabel_reused_ticker_rows() from public, anon, authenticated;
grant execute on function public.relabel_reused_ticker_rows() to service_role;
