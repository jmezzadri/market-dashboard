-- 2026-12-15 (health sweep, LESSONS 4.69). A symbol can belong to two companies
-- in turn; prices_eod is keyed on the symbol. The Dec 14 backfill added the
-- 2025-26 bars of funds and companies that no longer exist under symbols now
-- used by new listings, so SPCX (SpaceX, listed Jun 12) read YTD +574.5%.
-- Nothing is removed: the earlier company's rows are kept under "<SYMBOL>_old".

-- EchoStar changed symbol from SATS to ECHO on Jun 24; SATS is now a Strive
-- preferred. EchoStar's history belongs to ECHO.
update prices_eod p set ticker = 'ECHO'
 where p.ticker = 'SATS' and p.trade_date < '2026-06-24'
   and not exists (select 1 from prices_eod e where e.ticker = 'ECHO' and e.trade_date = p.trade_date);

-- Same-day hand-overs, and units the reference table has no listing date for:
-- Avidity -> Atrium (Feb 27), Sonnet -> a Southern Company unit, Greenfire rights.
update prices_eod set ticker = ticker || '_old'
 where (ticker = 'RNA'  and trade_date < '2026-02-27')
    or (ticker = 'SONN' and trade_date < '2026-11-20')
    or (ticker = 'GFRr' and trade_date < '2026-08-25');

-- Every other hand-over: the listing date on file agrees with the first bar
-- after a gap of 30+ days. A company that was halted and came back keeps its
-- old listing date, so it is never matched. More than 1,000 old rows is a
-- company with a real history (a symbol change): reported by NOTICE, not moved.
create or replace function public.relabel_reused_ticker_rows()
returns integer
language plpgsql
security definer
set search_path to 'public'
as $function$
declare r record; n integer := 0; k integer;
begin
  for r in
    select t.ticker, t.list_date,
           max(p.trade_date) filter (where p.trade_date <  t.list_date - 5) as old_last,
           min(p.trade_date) filter (where p.trade_date >= t.list_date - 5) as new_first,
           count(*)          filter (where p.trade_date <  t.list_date - 5) as n_old
      from ticker_reference t join prices_eod p on p.ticker = t.ticker
     where t.list_date >= current_date - 365
     group by 1, 2
  loop
    continue when r.n_old = 0 or r.new_first is null
              or r.new_first - r.old_last < 30 or r.new_first > r.list_date + 10;
    if r.n_old > 1000 then
      raise notice '% : % rows before its % listing - check for a symbol change', r.ticker, r.n_old, r.list_date;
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

select public.relabel_reused_ticker_rows();
