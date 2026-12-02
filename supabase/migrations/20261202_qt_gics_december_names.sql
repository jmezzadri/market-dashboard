-- qt_gics — curated GICS labels for the four names the 2026-12-01 scoring run
-- brought into the book with no label (PAYC, HALO, MANH, DOCU). /paper read
-- "Unclassified 19.9%" and RENDERED-DOM-SMOKE filed bug #1282. Standard GICS
-- sector / industry per company (Paycom sits in Industrials > Professional
-- Services since the 2023 GICS change). Back-fills the 2026-12-01 book.
--
-- Applied to production via MCP on 2026-12-02 (health sweep); this file is the record.
insert into qt_gics (ticker, sector, industry, source) values
  ('PAYC', 'Industrials',            'Professional Services', 'curated 2026-12-02'),
  ('HALO', 'Health Care',            'Biotechnology',         'curated 2026-12-02'),
  ('MANH', 'Information Technology', 'Software',              'curated 2026-12-02'),
  ('DOCU', 'Information Technology', 'Software',              'curated 2026-12-02')
on conflict (ticker) do update
  set sector = excluded.sector, industry = excluded.industry,
      source = excluded.source, updated_at = now();
update qt_target_book b
   set sector = g.sector, industry = g.industry
  from qt_gics g
 where g.ticker = b.symbol and b.rebalance_date = '2026-12-01'
   and (b.sector is null or b.industry is null);
