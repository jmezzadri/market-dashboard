/* Markets in the header search (2026-12-07 weekly check: "BTC" listed only
   stocks — a Bitcoin fund and a few miners — and no way to Bitcoin itself).
   The search answers the instruments on the market banner too: a match opens
   that tile's own detail pop-up, the same one a click on the banner opens.
   Matching is local and exact-ish: a word the reader types must start the
   banner label or one of its common names below. */
import { TAPE_ITEMS } from '../chrome/MarketTape';

const ALIASES = {
  spx_index: ['s&p 500', 's&p', 'spx', 'sp500', 'gspc'],
  ndx_index: ['nasdaq', 'ixic', 'nasdaq composite'],
  dji_index: ['dow', 'djia', 'dow jones'],
  rut_index: ['russell', 'rut', 'russell 2000', 'small caps'],
  n225_index: ['nikkei', 'japan stocks'],
  dax_index: ['dax', 'german stocks'],
  vix: ['vix', 'volatility'],
  move: ['move index', 'bond volatility'],
  ust_2y: ['2y', '2-year', 'two-year', '2 year treasury'],
  ust_10y: ['10y', '10-year', 'ten-year', '10 year treasury', 'treasury yield'],
  ust_30y: ['30y', '30-year', 'thirty-year', 'long bond'],
  yield_curve: ['2s10s', 'yield curve', 'curve'],
  hy_ig: ['hy oas', 'high yield', 'junk spread'],
  ig_oas: ['ig oas', 'investment grade'],
  usd: ['dxy', 'dollar index', 'dollar'],
  fx_eur: ['eur', 'euro', 'eurusd', 'eur/usd'],
  fx_jpy: ['yen', 'jpy', 'usdjpy', 'usd/jpy'],
  fx_gbp: ['gbp', 'pound', 'sterling', 'gbpusd', 'gbp/usd'],
  cmdty_oil: ['wti', 'crude', 'oil', 'crude oil'],
  cmdty_brent: ['brent', 'crude', 'oil'],
  cmdty_natgas: ['natural gas', 'nat gas', 'henry hub'],
  cmdty_ttf: ['ttf', 'european gas'],
  cmdty_gasoline: ['gasoline', 'rbob'],
  cmdty_heatoil: ['diesel', 'heating oil', 'ulsd'],
  cmdty_gold: ['gold', 'xau'],
  cmdty_silver: ['silver', 'xag'],
  cmdty_platinum: ['platinum'],
  cmdty_copper: ['copper'],
  cmdty_uranium: ['uranium', 'u3o8'],
  cmdty_corn: ['corn'],
  cmdty_wheat: ['wheat'],
  cmdty_soybeans: ['soybeans', 'soy'],
  crypto_btc: ['bitcoin', 'btc', 'btc-usd', 'btcusd', 'crypto'],
};

export function marketMatches(term) {
  const t = String(term || '').trim().toLowerCase();
  if (t.length < 2) return [];
  return TAPE_ITEMS.filter((r) => {
    const names = [r.label, ...(ALIASES[r.key] || [])].map((s) => String(s).toLowerCase());
    return names.some((n) => n === t || (t.length >= 3 && n.startsWith(t)));
  }).slice(0, 3).map((r) => ({ market: r.key, label: r.label }));
}

/* The banner listens for this and opens the tile's pop-up. */
export function openMarket(key) {
  try { window.dispatchEvent(new CustomEvent('mt:open-tape', { detail: { key } })); } catch { /* old browser */ }
}
