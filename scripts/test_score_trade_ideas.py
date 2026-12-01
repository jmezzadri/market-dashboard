#!/usr/bin/env python3
"""Self-test for score_trade_ideas.py, on synthetic history.

Why this exists: on the day the scorer shipped, all three published notes were
awaiting their entry close, so running it against real data proved nothing about
the logic that matters — entry selection, the invalidation stop, the horizon
close, and the excursion arithmetic. A scorer that is only exercised months
later, by the first call that goes wrong, is a scorer nobody should trust.

Run:  python scripts/test_score_trade_ideas.py
"""

import datetime as dt
import json
import os
import sys
import tempfile
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import score_trade_ideas as S  # noqa: E402


def hist(**series):
    """{'key': [(iso, value), ...]} in the shape load_history returns."""
    return {k: sorted(v) for k, v in series.items()}


def days(start, values):
    """Consecutive weekdays from `start`, one value each."""
    d, out = dt.date.fromisoformat(start), []
    for v in values:
        while d.weekday() >= 5:
            d += dt.timedelta(days=1)
        out.append((d.isoformat(), float(v)))
        d += dt.timedelta(days=1)
    return out


def idea(**kw):
    # Default published_at is AFTER the publication day's close (22:00 UTC),
    # so entry is that day's own close and the direction / invalidation /
    # horizon suites below can assume entry == first bar. TestEntry passes its
    # own stamps to exercise the mid-session and Sunday cases explicitly.
    base = {"id": "x", "date": "2026-01-05", "published_at": "2026-01-05T22:00:00Z",
            "kind": "equity", "title": "t",
            "instrument": "i", "position_type": "outright long",
            "scorecard": {"legs": [{"series": "px", "side": "long", "measure": "pct_change"}],
                          "horizon_months": 3}}
    base["scorecard"].update(kw.pop("scorecard", {}))
    base.update(kw)
    return base


class TestEntry(unittest.TestCase):
    """Rule 1 — entry is the last close that had SETTLED when the note went out.

    The regression these guard against is the one Joe caught on 2026-08-18: the
    original rule ("first close on or after the publish date") silently threw
    away the first full session of every note published outside market hours,
    so three live calls showed no performance four days in."""

    def test_note_published_midsession_enters_at_the_previous_close(self):
        """The equity note went out 11:01 AM ET Monday. Monday's close did not
        exist yet, so the reader was looking at Friday's — and Monday's move is
        part of the call, not excluded from it."""
        h = hist(px=[("2026-01-02", 100.0), ("2026-01-05", 110.0), ("2026-01-06", 121.0)])
        r = S.score_one(idea(date="2026-01-05", published_at="2026-01-05T15:00:00Z"), h, "2026-01-06")
        self.assertEqual(r["entry_date"], "2026-01-02")
        self.assertEqual(r["legs"][0]["entry_value"], 100.0)
        self.assertAlmostEqual(r["mark"], 21.0, places=6)   # 100 -> 121, Monday INCLUDED

    def test_sunday_note_enters_at_fridays_close(self):
        """The rates note went out 7:28 PM ET Sunday. Friday's close is the
        last price that existed; Monday's whole session belongs to the call."""
        h = hist(px=[("2026-01-02", 100.0), ("2026-01-05", 110.0)])
        r = S.score_one(idea(date="2026-01-04", published_at="2026-01-04T23:28:45Z"), h, "2026-01-05")
        self.assertEqual(r["entry_date"], "2026-01-02")
        self.assertAlmostEqual(r["mark"], 10.0, places=6)

    def test_note_published_after_the_close_enters_at_that_close(self):
        """Published 10 PM UTC — the day's close has settled, so it is the entry."""
        h = hist(px=[("2026-01-02", 100.0), ("2026-01-05", 110.0), ("2026-01-06", 121.0)])
        r = S.score_one(idea(date="2026-01-05", published_at="2026-01-05T22:00:00Z"), h, "2026-01-06")
        self.assertEqual(r["entry_date"], "2026-01-05")
        self.assertAlmostEqual(r["mark"], 10.0, places=6)

    def test_close_minutes_old_is_refused_conservatively(self):
        """4:30 PM ET (20:30 UTC) is before the 21:00 cutoff: futures and FX
        have not settled, so the note takes the previous close rather than
        claiming a settle it could not have seen."""
        h = hist(px=[("2026-01-02", 100.0), ("2026-01-05", 110.0)])
        r = S.score_one(idea(date="2026-01-05", published_at="2026-01-05T20:30:00Z"), h, "2026-01-06")
        self.assertEqual(r["entry_date"], "2026-01-02")

    def test_entry_can_never_be_a_price_published_after_the_note(self):
        """The anti-cherry-pick property: no matter how good a later print
        looks, the lookup walks BACKWARDS from the publication stamp."""
        h = hist(px=days("2026-01-05", [100, 500, 900]))
        r = S.score_one(idea(date="2026-01-06", published_at="2026-01-06T15:00:00Z"), h, "2026-01-08")
        self.assertEqual(r["legs"][0]["entry_value"], 100.0)

    def test_missing_published_at_falls_back_to_the_prior_close(self):
        h = hist(px=[("2026-01-02", 100.0), ("2026-01-05", 110.0)])
        i = idea(date="2026-01-05"); del i["published_at"]
        r = S.score_one(i, h, "2026-01-06")
        self.assertEqual(r["entry_date"], "2026-01-02")

    def test_pending_when_no_close_predates_publication(self):
        h = hist(px=[("2026-02-01", 100.0)])
        r = S.score_one(idea(date="2026-01-05"), h, "2026-02-02")
        self.assertEqual(r["status"], "pending_entry")
        self.assertIn("no settled close", r["reason"])

    def test_missing_series_is_unscoreable_not_silent(self):
        r = S.score_one(idea(), hist(other=[("2026-01-05", 1.0)]), "2026-01-06")
        self.assertEqual(r["status"], "unscoreable")
        self.assertIn("not in indicator_history", r["reason"])

    def test_note_without_scorecard_is_reported_not_dropped(self):
        i = idea()
        del i["scorecard"]
        r = S.score_one(i, hist(px=days("2026-01-05", [1, 2])), "2026-01-06")
        self.assertEqual(r["status"], "unscoreable")


class TestDirection(unittest.TestCase):
    def test_short_leg_profits_when_series_falls(self):
        h = hist(px=days("2026-01-05", [100, 90]))
        r = S.score_one(idea(scorecard={"legs": [{"series": "px", "side": "short"}]}), h, "2026-01-06")
        self.assertAlmostEqual(r["mark"], 10.0, places=6)

    def test_level_change_is_no_longer_a_legal_leg_measure(self):
        """Retired 2026-08-18. A raw spread move is not a return: it cannot be
        netted against another leg, sized to a risk budget, or compared to a
        benchmark. The old behaviour printed '+0.01pp' beside equity returns in
        per cent and invited exactly the comparison it could not support, so it
        now fails loudly with the fix in the message."""
        h = hist(be=days("2026-01-05", [2.30, 2.45]))
        r = S.score_one(idea(scorecard={"legs": [{"series": "be", "side": "long",
                                                  "measure": "level_change"}]}), h, "2026-01-06")
        self.assertEqual(r["status"], "unscoreable")
        self.assertIn("not a return", r["reason"])
        self.assertIn("bond_return", r["reason"])

    def test_a_yield_leg_becomes_a_price_return_via_duration(self):
        """A 10y at 4.72% has a modified duration of 7.899, so +10bp is -0.79%.

        Both figures are cross-checked against the textbook route (Macaulay
        duration of a par bond, then divided by 1 + y/2): 8.0851 -> 7.8987 and
        8.9337 -> 8.8260. The closed form in the scorer agrees to four decimals.
        An earlier version of this test asserted 7.856 from mental arithmetic
        and the CODE was right — which is the whole reason the expected values
        here are derived rather than remembered."""
        self.assertAlmostEqual(S.modified_duration(4.72, 10), 7.8987, places=3)
        self.assertAlmostEqual(S.modified_duration(2.44, 10), 8.8260, places=3)
        h = hist(y=days("2026-01-05", [4.72, 4.82]))
        r = S.score_one(idea(scorecard={"legs": [{"series": "y", "side": "long",
                                                  "measure": "bond_return",
                                                  "maturity_years": 10}]}), h, "2026-01-06")
        self.assertEqual(r["unit"], "%")
        self.assertAlmostEqual(r["legs"][0]["return_pct"], -0.7899, places=3)

    def test_bond_leg_without_a_maturity_is_unscoreable(self):
        """Duration cannot be inferred from a yield alone — refuse, don't guess."""
        h = hist(y=days("2026-01-05", [4.72, 4.82]))
        r = S.score_one(idea(scorecard={"legs": [{"series": "y", "side": "long",
                                                  "measure": "bond_return"}]}), h, "2026-01-06")
        self.assertEqual(r["status"], "unscoreable")
        self.assertIn("maturity_years", r["reason"])

    def test_both_sides_are_reported_and_netted(self):
        """Joe 2026-08-18: show what we said to buy, what we said to sell, and
        the net — not one opaque number off a pre-computed ratio."""
        h = hist(a=days("2026-01-05", [100, 102]), b=days("2026-01-05", [100, 101]))
        r = S.score_one(idea(scorecard={"legs": [
            {"series": "a", "side": "long", "measure": "pct_change"},
            {"series": "b", "side": "short", "measure": "pct_change"}]}), h, "2026-01-06")
        self.assertAlmostEqual(r["buy_pct"], 2.0, places=6)
        self.assertAlmostEqual(r["sell_pct"], 1.0, places=6)
        # The headline IS buy minus sell. Nothing is folded into it — the whole
        # point is that a reader can do this subtraction themselves.
        self.assertAlmostEqual(r["position_pct"], 1.0, places=6)
        self.assertAlmostEqual(r["mark"], 1.0, places=6)

    def test_the_size_never_touches_the_headline(self):
        """The risk multiple is carried, and kept out of `mark`. If it ever
        leaks back into the headline the buy-minus-sell subtraction on the page
        stops working, which is the bug this rule exists to prevent."""
        h = hist(a=days("2026-01-05", [100, 102]))
        r = S.score_one(idea(scorecard={"legs": [{"series": "a", "side": "long",
                                                  "measure": "pct_change"}]}), h, "2026-01-06")
        m = r["sizing"]["multiple"]
        self.assertAlmostEqual(r["mark"], r["position_pct"], places=6)
        self.assertAlmostEqual(r["risk_sized_pct"], r["position_pct"] * m, places=6)

    def test_size_falls_back_to_1x_when_vol_cannot_be_measured(self):
        """Two observations is not a volatility. Say so, size at 1x, and record
        the reason — never invent a multiple off three days of data."""
        h = hist(a=days("2026-01-05", [100, 102]))
        r = S.score_one(idea(scorecard={"legs": [{"series": "a", "side": "long",
                                                  "measure": "pct_change"}]}), h, "2026-01-06")
        self.assertEqual(r["sizing"]["multiple"], 1.0)
        self.assertEqual(r["sizing"]["method"], "none")
        self.assertIn("reason", r["sizing"])
        self.assertAlmostEqual(r["risk_sized_pct"], r["mark"], places=6)

    def test_two_legs_are_weighted_and_netted(self):
        h = hist(a=days("2026-01-05", [100, 110]), b=days("2026-01-05", [100, 105]))
        r = S.score_one(idea(scorecard={"legs": [
            {"series": "a", "side": "long"}, {"series": "b", "side": "short"}]}), h, "2026-01-06")
        self.assertAlmostEqual(r["mark"], 5.0, places=6)   # +10 long, -5 short


class TestInvalidation(unittest.TestCase):
    def test_stop_closes_the_call_there_not_at_the_recovery(self):
        """Rule 3 — the whole point. Price craters through the stop, then
        rallies to a profit. The call is marked at the stop, at a loss."""
        h = hist(px=days("2026-01-05", [100, 95, 80, 90, 130]))
        r = S.score_one(idea(scorecard={"horizon_months": 6,
                                        "invalidation": {"series": "px", "op": "<=", "level": 85}}),
                        h, "2026-06-01")
        self.assertEqual(r["status"], "closed_invalidated")
        self.assertAlmostEqual(r["result"], -20.0, places=6)
        self.assertEqual(r["invalidation"]["date"], h["px"][2][0])
        self.assertLess(r["mark"], 0, "a stopped call must not be marked at the later rally")

    def test_setup_cannot_be_invalid_on_the_day_it_is_taken(self):
        h = hist(px=days("2026-01-05", [100, 101, 102]))
        r = S.score_one(idea(scorecard={"invalidation": {"series": "px", "op": "<=", "level": 100}}),
                        h, "2026-01-08")
        self.assertEqual(r["status"], "open")

    def test_weekly_close_basis_ignores_a_midweek_breach(self):
        """'A weekly close below 2.10' must not trigger on a Tuesday print."""
        # Mon..Fri, breaching only on the Tuesday
        h = hist(px=days("2026-01-05", [100, 80, 100, 100, 100]))
        r = S.score_one(idea(scorecard={"invalidation": {"series": "px", "op": "<=", "level": 85,
                                                         "basis": "weekly_close"}}), h, "2026-01-09")
        self.assertEqual(r["status"], "open")

    def test_weekly_close_basis_does_trigger_on_the_week_end(self):
        h = hist(px=days("2026-01-05", [100, 100, 100, 100, 80, 100]))
        r = S.score_one(idea(scorecard={"invalidation": {"series": "px", "op": "<=", "level": 85,
                                                         "basis": "weekly_close"}}), h, "2026-01-12")
        self.assertEqual(r["status"], "closed_invalidated")

    def test_unhit_stop_is_still_reported_so_the_rule_is_visible(self):
        h = hist(px=days("2026-01-05", [100, 105]))
        r = S.score_one(idea(scorecard={"invalidation": {"series": "px", "op": "<=", "level": 50}}),
                        h, "2026-01-06")
        self.assertIsNone(r["invalidation"]["date"])
        self.assertIn("px <= 50", r["invalidation"]["rule"])


class TestThesisReviewClose(unittest.TestCase):
    """Rule 5a (2026-09-30) — a BROKEN verdict from the weekly thesis review
    closes the call at the last close on or before the review date, and the
    later path is not counted."""

    def test_broken_verdict_closes_at_the_last_close_before_the_review(self):
        # Mon 01-05 .. entry 100; review dated Sat 01-10 -> closes on Fri 01-09 (bar 4); the rally after is ignored
        h = hist(px=days("2026-01-05", [100, 101, 99, 98, 97, 150, 160]))
        r = S.score_one(idea(), h, "2026-01-14", {"x": "2026-01-10"})
        self.assertEqual(r["status"], "closed_thesis")
        self.assertEqual(r["mark_date"], h["px"][4][0])
        self.assertAlmostEqual(r["mark"], -3.0, places=3)
        self.assertEqual(r["thesis_review_close"]["review_date"], "2026-01-10")

    def test_stop_hit_first_still_wins(self):
        h = hist(px=days("2026-01-05", [100, 80, 90, 95, 99, 120]))
        r = S.score_one(idea(scorecard={"invalidation": {"series": "px", "op": "<=", "level": 85}}),
                        h, "2026-01-14", {"x": "2026-01-10"})
        self.assertEqual(r["status"], "closed_invalidated")

    def test_review_dated_before_entry_is_ignored(self):
        h = hist(px=days("2026-01-05", [100, 101, 102]))
        r = S.score_one(idea(), h, "2026-01-08", {"x": "2026-01-03"})
        self.assertEqual(r["status"], "open")

    def test_other_notes_are_untouched(self):
        h = hist(px=days("2026-01-05", [100, 101, 102]))
        r = S.score_one(idea(), h, "2026-01-08", {"someone-else": "2026-01-06"})
        self.assertEqual(r["status"], "open")

    def test_loader_takes_the_earliest_broken_date_and_ignores_other_verdicts(self):
        doc = {"latest": {"review_date": "2026-01-20", "calls": [{"id": "a", "verdict": "broken"}, {"id": "b", "verdict": "weakened"}]},
               "history": [{"review_date": "2026-01-13", "calls": [{"id": "a", "verdict": "broken"}]}]}
        with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as f:
            json.dump(doc, f)
        try:
            self.assertEqual(S.load_review_closes(f.name), {"a": "2026-01-13"})
        finally:
            os.unlink(f.name)
        self.assertEqual(S.load_review_closes("/nonexistent/thesis_reviews.json"), {})

    def test_a_monday_review_closes_at_its_own_marks_date_not_mondays_close(self):
        # 2026-12-01: written pre-open Monday from Friday's marks; the verdict
        # says "closed at Friday's close". Monday's close must not be used.
        doc = {"latest": {"review_date": "2026-11-30", "marked_to": "2026-11-27",
                          "calls": [{"id": "a", "verdict": "broken"}]}}
        with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as f:
            json.dump(doc, f)
        try:
            self.assertEqual(S.load_review_closes(f.name), {"a": "2026-11-27"})
        finally:
            os.unlink(f.name)


class TestHorizonAndPath(unittest.TestCase):
    def test_closes_at_the_horizon_and_ignores_what_happened_after(self):
        h = hist(px=days("2026-01-05", [100] + [100] * 60 + [500] * 20))
        r = S.score_one(idea(scorecard={"horizon_months": 1}), h, "2026-06-01")
        self.assertEqual(r["status"], "closed_horizon")
        self.assertEqual(r["target_date"], "2026-02-05")
        self.assertLess(r["result"], 1.0, "the post-horizon spike must not be counted")

    def test_open_before_the_horizon(self):
        h = hist(px=days("2026-01-05", [100, 101]))
        r = S.score_one(idea(scorecard={"horizon_months": 6}), h, "2026-01-06")
        self.assertEqual(r["status"], "open")
        self.assertIsNone(r["result"])

    def test_excursions_record_the_path_not_just_the_destination(self):
        """Rule 4 — a call that was 20% underwater and finished flat."""
        h = hist(px=days("2026-01-05", [100, 130, 80, 100]))
        r = S.score_one(idea(scorecard={"horizon_months": 6}), h, "2026-01-09")
        self.assertAlmostEqual(r["max_favourable"]["value"], 30.0, places=6)
        self.assertAlmostEqual(r["max_adverse"]["value"], -20.0, places=6)
        self.assertAlmostEqual(r["mark"], 0.0, places=6)

    def test_benchmark_is_always_the_sp500_one_yardstick_per_page(self):
        """Joe 2026-08-25: every row is measured against the S&P 500 — a
        note-level benchmark override is ignored, and the difference is the
        gap to the S&P over the same days."""
        h = hist(px=days("2026-01-05", [100, 110]),
                 spx_index=days("2026-01-05", [100, 104]))
        r = S.score_one(idea(scorecard={"benchmark": {"series": "bm"}}), h, "2026-01-06")
        self.assertEqual(r["benchmark"]["series"], "spx_index")
        self.assertEqual(r["benchmark"]["label"], "S&P 500")
        self.assertAlmostEqual(r["benchmark"]["difference"], 6.0, places=6)

    def test_benchmark_uses_the_index_last_close_when_the_call_is_marked_later(self):
        """Joe 2026-10-08: "how come my long Natgas trade shows - in the vs.
        S&P500 column?" The call was marked for a session the S&P had not
        closed yet, and the comparison went blank. The index's last close on
        or before the mark date is used and its date recorded: call +21%,
        index +4% as of the day before, gap +17."""
        h = hist(px=days("2026-01-05", [100, 110, 121]),
                 spx_index=days("2026-01-05", [100, 104]))
        r = S.score_one(idea(), h, "2026-01-07")
        self.assertAlmostEqual(r["mark"], 21.0, places=6)
        self.assertEqual(r["benchmark"]["as_of"], "2026-01-06")
        self.assertAlmostEqual(r["benchmark"]["move"], 4.0, places=6)
        self.assertAlmostEqual(r["benchmark"]["difference"], 17.0, places=6)

    def test_benchmark_stays_blank_when_the_index_is_stale(self):
        """An index more than four days behind the mark is not the same days;
        a blank is honest, a stale yardstick is not."""
        px = days("2026-01-05", [100, 101, 102, 103, 104, 105, 106, 107, 108])
        h = hist(px=px, spx_index=days("2026-01-05", [100, 104]))
        r = S.score_one(idea(), h, px[-1][0])
        self.assertIsNone(r["benchmark"])


class TestSummaryDiscipline(unittest.TestCase):
    def test_no_hit_rate_below_the_threshold(self):
        """Rule 5 — three calls is not a track record."""
        rows = [{"id": str(i), "status": "closed_horizon", "result": 5.0} for i in range(3)]
        s = S.summarise(rows)
        self.assertTrue(s["stats_withheld"])
        self.assertNotIn("hit_rate", s)
        self.assertIn("mislead", s["stats_withheld_reason"])

    def test_hit_rate_appears_once_the_sample_exists(self):
        rows = [{"id": str(i), "status": "closed_horizon", "result": (5.0 if i < 7 else -3.0)}
                for i in range(S.MIN_CLOSED_FOR_STATS)]
        s = S.summarise(rows)
        self.assertFalse(s["stats_withheld"])
        self.assertEqual(s["hit_rate"], 70.0)

    def test_losers_and_unscoreables_are_counted_never_dropped(self):
        rows = ([{"id": "w", "status": "closed_horizon", "result": 9.0}]
                + [{"id": "l", "status": "closed_invalidated", "result": -9.0}]
                + [{"id": "u", "status": "unscoreable", "reason": "series gone"}])
        s = S.summarise(rows)
        self.assertEqual(s["published"], 3)
        self.assertEqual(s["closed"], 2)
        self.assertEqual(s["unscoreable"], 1)
        self.assertEqual(s["unscoreable_reasons"][0]["reason"], "series gone")


class TestRealFile(unittest.TestCase):
    def test_published_notes_all_carry_a_markable_scorecard(self):
        """Every live note must be scoreable — pending entry is fine, a broken
        or absent scorecard is not."""
        root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        ideas_p = os.path.join(root, S.IDEAS_PATH)
        hist_p = os.path.join(root, S.HISTORY_PATH)
        if not (os.path.exists(ideas_p) and os.path.exists(hist_p)):
            self.skipTest("run from the repo root")
        with open(ideas_p, encoding="utf-8") as f:
            doc = json.load(f)
        h = S.load_history(hist_p)
        # Single-name legs live in prices_eod, not indicator_history.json —
        # attach them the same way main() does, or every ticker leg reads as
        # unscoreable here whatever the database says (found 2026-09-09, the
        # day the first ticker leg — WEAT — was published).
        h = S.attach_ticker_series(h, doc["ideas"])
        creds = bool(os.environ.get("SUPABASE_URL") and os.environ.get("SUPABASE_SERVICE_ROLE_KEY"))
        today = dt.date.today().isoformat()
        bad = []
        for i in doc["ideas"]:
            r = S.score_one(i, h, today)
            if r["status"] != "unscoreable":
                continue
            if not creds and "ticker:" in str(r.get("reason", "")):
                # No database credentials in this environment, so the ticker
                # fetch cannot succeed; CI runs this test WITH credentials and
                # enforces it for real.
                continue
            bad.append((i["date"], r["reason"]))
        self.assertEqual(bad, [], f"unscoreable published notes: {bad}")


class TestPortfolio(unittest.TestCase):
    """The book view (Joe, 2026-10-09): one total return, an annualized
    figure, and a realized / unrealized split that adds up to the total.
    2026-10-21 (Decision 5): the book is a notional 100, each call held at the
    weight its note stated; contribution = weight x return / 100, exactly."""

    SPX = days("2026-01-05", [100, 101, 102, 103, 104, 105, 106, 107, 108, 109])

    def _rows(self, ideas, h, today):
        return [S.score_row(i, h, today) for i in ideas]

    def test_single_open_call_at_weight_10_contributes_a_tenth_of_its_return(self):
        h = hist(px=days("2026-01-05", [100, 110, 121]), spx_index=self.SPX[:3])
        rows = self._rows([idea(sizing={"weight": 10})], h, "2026-01-07")
        p = S.portfolio(rows, h)
        self.assertAlmostEqual(rows[0]["book"]["return_pct"], 21.0, places=4)
        self.assertAlmostEqual(rows[0]["book"]["contribution_pct"], 2.1, places=4)
        self.assertAlmostEqual(rows[0]["contribution_pct"], 2.1, places=4)
        self.assertAlmostEqual(p["summary"]["total_return_pct"], 2.1, places=4)
        self.assertAlmostEqual(p["summary"]["unrealized_contribution_pct"], 2.1, places=4)
        self.assertEqual(p["summary"]["realized_contribution_pct"], 0.0)
        self.assertEqual(p["summary"]["positions_closed"], 0)
        self.assertEqual(p["summary"]["invested_now"], 10.0)
        self.assertEqual(p["summary"]["cash_now"], 90.0)
        self.assertEqual(p["line"][0][1:], [0.0, 0.0, 0])        # inception row is zero
        # Benchmark held at the same 10 of 100: the index's daily moves, each
        # at a tenth (session 1: +1.00%, session 2: +0.99%).
        self.assertAlmostEqual(p["summary"]["benchmark_total_pct"], 0.1 * (1.0 + (102 / 101 - 1) * 100), places=3)

    def test_a_note_without_a_weight_is_counted_at_ten_and_says_so(self):
        h = hist(px=days("2026-01-05", [100, 110, 121]), spx_index=self.SPX[:3])
        rows = self._rows([idea()], h, "2026-01-07")
        self.assertEqual(rows[0]["weight"], 10.0)
        self.assertFalse(rows[0]["weight_stated"])
        self.assertIn("counted at the standard", rows[0]["weight_note"])

    def test_two_calls_at_their_own_weights_and_contributions_add_up(self):
        """a at 10 of 100: +21% -> 2.1 points. b at 5 of 100: -10% -> -0.5. Total +1.6."""
        h = hist(a=days("2026-01-05", [100, 110, 121]), b=days("2026-01-05", [100, 90, 90]),
                 spx_index=self.SPX[:3])
        ideas = [idea(id="a", sizing={"weight": 10}, scorecard={"legs": [{"series": "a", "side": "long", "measure": "pct_change"}]}),
                 idea(id="b", sizing={"weight": 5}, scorecard={"legs": [{"series": "b", "side": "long", "measure": "pct_change"}]})]
        rows = self._rows(ideas, h, "2026-01-07")
        p = S.portfolio(rows, h)["summary"]
        self.assertAlmostEqual(p["total_return_pct"], 1.6, places=4)
        total = sum(r["book"]["contribution_pct"] for r in rows)
        self.assertAlmostEqual(total, p["total_return_pct"], places=3)
        self.assertEqual((p["min_positions_held"], p["max_positions_held"]), (2, 2))
        self.assertEqual((p["min_invested"], p["max_invested"]), (15.0, 15.0))

    def test_realized_plus_unrealized_is_the_total_and_a_stop_stays_at_the_stop(self):
        """Call a is stopped on day 2 at -20% and then rallies; the book
        must keep the stopped loss and take nothing from the rally."""
        h = hist(a=days("2026-01-05", [100, 95, 80, 200, 300]), b=days("2026-01-05", [100, 100, 100, 110, 110]),
                 spx_index=self.SPX[:5])
        ideas = [idea(id="a", sizing={"weight": 10}, scorecard={"legs": [{"series": "a", "side": "long", "measure": "pct_change"}],
                                        "invalidation": {"series": "a", "op": "<=", "level": 80, "basis": "close"}}),
                 idea(id="b", sizing={"weight": 10}, scorecard={"legs": [{"series": "b", "side": "long", "measure": "pct_change"}]})]
        rows = self._rows(ideas, h, "2026-01-09")
        a = next(r for r in rows if r["id"] == "a")
        self.assertEqual(a["status"], "closed_invalidated")
        self.assertEqual(a["close_reason"], "Exit level reached")
        self.assertEqual(a["close_date"], "2026-01-07")
        p = S.portfolio(rows, h)["summary"]
        self.assertAlmostEqual(a["book"]["return_pct"], -20.0, places=4)
        self.assertAlmostEqual(a["book"]["contribution_pct"], -2.0, places=4)
        self.assertAlmostEqual(p["realized_contribution_pct"], -2.0, places=4)
        self.assertAlmostEqual(p["unrealized_contribution_pct"], 1.0, places=4)
        self.assertAlmostEqual(p["realized_contribution_pct"] + p["unrealized_contribution_pct"],
                               p["total_return_pct"], places=3)
        self.assertEqual(p["realized_by_year"], {"2026": -2.0})

    def test_everything_is_cut_at_the_benchmarks_last_close(self):
        """The call has printed a session the index has not (LESSONS 6.24):
        the book and the row's book figures stop at the index's date."""
        h = hist(px=days("2026-01-05", [100, 110, 150]), spx_index=self.SPX[:2])
        rows = self._rows([idea(sizing={"weight": 10})], h, "2026-01-07")
        p = S.portfolio(rows, h)
        self.assertEqual(p["summary"]["as_of"], "2026-01-06")
        self.assertAlmostEqual(p["summary"]["total_return_pct"], 1.0, places=4)
        self.assertAlmostEqual(rows[0]["book"]["return_pct"], 10.0, places=4)
        self.assertAlmostEqual(rows[0]["mark"], 50.0, places=4)     # the row's own mark is untouched

    def test_the_book_waits_for_an_open_call_that_has_not_printed_the_index_session(self):
        """2026-11-13: the index has closed 01-08 but the call's price panel
        (vendor T+1) has not. The book and its benchmark both stop at 01-07,
        so the S&P's 01-08 move is never set against a flat book."""
        h = hist(px=days("2026-01-05", [100, 110, 121]), spx_index=self.SPX[:4])
        rows = self._rows([idea(sizing={"weight": 10})], h, "2026-01-08")
        p = S.portfolio(rows, h)["summary"]
        self.assertEqual(p["as_of"], "2026-01-07")
        self.assertAlmostEqual(p["total_return_pct"], 2.1, places=4)
        self.assertAlmostEqual(p["benchmark_total_pct"], 0.1 * (1.0 + (102 / 101 - 1) * 100), places=3)
        self.assertEqual(rows[0]["book"]["as_of"], "2026-01-07")

    def test_a_call_whose_feed_has_stalled_does_not_hold_the_book_back(self):
        h = hist(px=days("2026-01-05", [100, 110]), spx_index=self.SPX[:9])
        rows = self._rows([idea(sizing={"weight": 10}, scorecard={"horizon_months": 12})], h, "2026-01-15")
        p = S.portfolio(rows, h)["summary"]
        self.assertEqual(p["as_of"], "2026-01-15")

    def test_a_missing_print_carries_the_last_value(self):
        px = [("2026-01-05", 100.0), ("2026-01-06", 110.0), ("2026-01-08", 121.0)]   # no 01-07 print
        h = hist(px=px, spx_index=self.SPX[:4])
        rows = self._rows([idea(sizing={"weight": 10})], h, "2026-01-08")
        line = S.portfolio(rows, h)["line"]
        self.assertAlmostEqual(line[2][1], 1.0, places=4)     # 01-07 carried
        self.assertAlmostEqual(line[3][1], 2.1, places=4)

    def test_annualized_is_withheld_on_a_short_record_and_compounded_on_a_long_one(self):
        h = hist(px=days("2026-01-05", [100, 110, 121]), spx_index=self.SPX[:3])
        p = S.portfolio(self._rows([idea()], h, "2026-01-07"), h)["summary"]
        self.assertIsNone(p["annualized_pct"])
        self.assertIn("days of history", p["annualized_withheld_reason"])
        n = 60
        h = hist(px=days("2026-01-05", [100 + i for i in range(n)]), spx_index=days("2026-01-05", [100] * n))
        rows = self._rows([idea(scorecard={"horizon_months": 12})], h, "2026-03-30")
        p = S.portfolio(rows, h)["summary"]
        want = ((1 + p["total_return_pct"] / 100) ** (365 / p["calendar_days"]) - 1) * 100
        self.assertAlmostEqual(p["annualized_pct"], want, places=3)
        self.assertAlmostEqual(p["benchmark_annualized_pct"], 0.0, places=4)
        self.assertAlmostEqual(p["excess_annualized_pct"], want, places=3)

    def test_pending_and_unscoreable_calls_are_left_out_and_nothing_marked_is_none(self):
        h = hist(px=days("2026-01-05", [100, 110]), spx_index=self.SPX[:2])
        rows = self._rows([idea(id="bad", scorecard={"legs": [{"series": "nope", "side": "long"}]})], h, "2026-01-06")
        self.assertIsNone(S.portfolio(rows, h))
        rows = self._rows([idea(), idea(id="bad", scorecard={"legs": [{"series": "nope", "side": "long"}]})], h, "2026-01-06")
        p = S.portfolio(rows, h)["summary"]
        self.assertEqual(p["positions_open"], 1)
        self.assertNotIn("book", next(r for r in rows if r["id"] == "bad"))

class TestEventNotes(unittest.TestCase):
    """Decision 4 (2026-10-21): an event note is marked at expiry from the
    underlying's close against the strikes; the premium is the most it can
    lose; an early close on a broken critical review condition is marked at
    intrinsic value."""

    SPX = days("2026-01-05", [100] * 12)

    def _event(self, **kw):
        ev = {"structure": "call_spread", "underlying": "TLT", "strikes": [80, 86], "width": 6.0,
              "premium": 1.32, "premium_pct_of_width": 0.22, "expiry": "2026-01-16", "resolves_by": "2026-01-16",
              "payoff_ratio": (6 - 1.32) / 1.32, "breakeven_odds_pct": 22.0, "edge_odds_pct": 40.0, "implied_odds_pct": 35.0}
        ev.update(kw)
        return idea(kind="event", sizing={"weight": 1.5},
                    event={"name": "US-Iran agreement that reopens the Strait of Hormuz"},
                    scorecard={"legs": [{"series": "ticker:TLT", "side": "long", "measure": "pct_change", "short_label": "TLT"}],
                               "horizon_months": 1, "event": ev})

    def test_call_spread_paid_off_in_full_at_expiry(self):
        h = hist(**{"ticker:TLT": days("2026-01-05", [78, 79, 81, 84, 87, 90, 91, 92, 92, 93]), "spx_index": self.SPX})
        r = S.score_row(self._event(), h, "2026-01-16")
        self.assertEqual(r["status"], "closed_horizon")
        self.assertEqual(r["close_date"], "2026-01-16")
        self.assertAlmostEqual(r["mark"], 100.0 * (6.0 / 1.32 - 1.0), places=3)   # +354.5%: the payoff ratio
        self.assertAlmostEqual(r["result"], r["mark"], places=6)
        self.assertEqual(r["event"]["state"], "settled at expiry from the underlying's close")
        self.assertAlmostEqual(r["contribution_pct"], 1.5 / 100 * r["mark"], places=4)   # 1.5 x 354.5% = +5.3 points

    def test_call_spread_expiring_worthless_loses_exactly_the_premium(self):
        h = hist(**{"ticker:TLT": days("2026-01-05", [78, 77, 76, 75, 74, 73, 72, 71, 70, 70]), "spx_index": self.SPX})
        r = S.score_row(self._event(), h, "2026-01-16")
        self.assertEqual(r["status"], "closed_horizon")
        self.assertAlmostEqual(r["mark"], -100.0, places=6)
        self.assertAlmostEqual(r["max_adverse"]["value"], -100.0, places=6)
        self.assertAlmostEqual(r["contribution_pct"], -1.5, places=6)   # weight 1.5: the most it can lose

    def test_before_expiry_the_position_is_open_and_shows_the_distance_to_the_long_strike(self):
        h = hist(**{"ticker:TLT": days("2026-01-05", [78, 79, 76]), "spx_index": self.SPX[:3]})
        r = S.score_row(self._event(), h, "2026-01-07")
        self.assertEqual(r["status"], "open")
        self.assertIsNone(r["result"])
        self.assertEqual(r["event"]["state"], "open — resolves 2026-01-16")
        self.assertAlmostEqual(r["event"]["distance_to_long_strike_pct"], 100 * (80 / 76 - 1), places=2)
        self.assertAlmostEqual(r["mark"], -100.0, places=6)         # no intrinsic value yet
        self.assertIsNone(r["invalidation"])                       # the premium is the stop

    def test_a_broken_critical_condition_closes_early_at_intrinsic_value(self):
        # Day 4 close 84: intrinsic 4 on a 1.32 premium -> +203%; the review
        # dated day 4 closes it there, and the later rally to 92 is ignored.
        h = hist(**{"ticker:TLT": days("2026-01-05", [78, 79, 81, 84, 87, 90, 91, 92, 92, 93]), "spx_index": self.SPX})
        r = S.score_row(self._event(), h, "2026-01-16", review_closes={"x": "2026-01-08"})
        self.assertEqual(r["status"], "closed_thesis")
        self.assertEqual(r["close_date"], "2026-01-08")
        self.assertAlmostEqual(r["mark"], 100.0 * (4.0 / 1.32 - 1.0), places=3)
        self.assertEqual(r["event"]["state"], "closed early at intrinsic value on the weekly review")

    def test_put_spread_mirrors_the_call_spread(self):
        h = hist(**{"ticker:TLT": days("2026-01-05", [78, 79, 76, 74, 70, 60, 60, 60, 60, 60]), "spx_index": self.SPX})
        r = S.score_row(self._event(structure="put_spread", strikes=[76, 70]), h, "2026-01-16")
        self.assertAlmostEqual(r["mark"], 100.0 * (6.0 / 1.32 - 1.0), places=3)

    def test_event_rows_sit_in_the_book_at_their_premium_weight(self):
        h = hist(**{"ticker:TLT": days("2026-01-05", [78, 79, 81, 84, 87, 90, 91, 92, 92, 93]),
                    "px": days("2026-01-05", [100] * 10), "spx_index": self.SPX})
        rows = [S.score_row(self._event(), h, "2026-01-16"), S.score_row(idea(id="s", sizing={"weight": 10}), h, "2026-01-16")]
        p = S.portfolio(rows, h)["summary"]
        self.assertAlmostEqual(p["realized_contribution_pct"], 1.5 / 100 * 100.0 * (6.0 / 1.32 - 1.0), places=3)
        self.assertAlmostEqual(p["unrealized_contribution_pct"], 0.0, places=6)
        self.assertAlmostEqual(p["total_return_pct"], p["realized_contribution_pct"], places=3)


class TestOptionNotes(unittest.TestCase):
    """2026-10-29 (bug #1277): a note whose vehicle is a listed put or call is
    marked as that option — Black-Scholes from the underlying's close, the
    named implied-volatility series and the named rate series, intrinsic at
    expiry — never as its underlying."""

    SPX = days("2026-01-05", [100] * 12)
    VIX = days("2026-01-05", [16.0] * 12)
    R2 = days("2026-01-05", [4.0] * 12)

    def _opt(self, spy, **kw):
        op = {"underlying": "SPY", "structure": "put", "strike": 100.0, "expiry": "2026-01-16",
              "iv_series": "vix", "rate_series": "ust_2y", "dividend_yield_pct": 0}
        op.update(kw)
        h = hist(**{"ticker:SPY": days("2026-01-05", spy), "spx_index": self.SPX, "vix": self.VIX, "ust_2y": self.R2})
        i = idea(sizing={"weight": 5},
                 scorecard={"legs": [{"series": "ticker:SPY", "side": "short", "measure": "pct_change", "short_label": "SPY 100 put, Jan 16"}],
                            "horizon_weeks": 3, "invalidation": {"series": "spx_index", "op": ">", "level": 103, "basis": "close"},
                            "option": op})
        return i, h

    def test_black_scholes_put_call_parity_and_intrinsic_at_expiry(self):
        c = S.black_scholes("call", 100, 100, 0.25, 0.2, 0.04)
        p = S.black_scholes("put", 100, 100, 0.25, 0.2, 0.04)
        import math
        self.assertAlmostEqual(c - p, 100 - 100 * math.exp(-0.04 * 0.25), places=9)     # parity
        self.assertAlmostEqual(c, 4.485, places=2)      # by hand: d1 0.15, d2 0.05 -> 55.96 - 51.47
        self.assertAlmostEqual(S.black_scholes("put", 95, 100, 0.0, 0.2), 5.0, places=9)   # intrinsic at expiry
        self.assertAlmostEqual(S.black_scholes("call", 95, 100, 0.0, 0.2), 0.0, places=9)

    def test_the_premium_is_modelled_at_the_entry_close_and_the_mark_is_on_the_premium(self):
        i, h = self._opt([100, 100, 98, 96])
        r = S.score_row(i, h, "2026-01-08")
        self.assertEqual(r["status"], "open")
        self.assertEqual(r["entry_date"], "2026-01-05")
        self.assertEqual(r["trade_label"], "Long SPY 100 put, Jan 16")
        prem = S.black_scholes("put", 100, 100, 11 / 365, 0.16, 0.04)
        self.assertAlmostEqual(r["option"]["premium"], round(prem, 4), places=4)
        self.assertIn("modelled at the entry close", r["option"]["premium_basis"])
        v = S.black_scholes("put", 96, 100, 8 / 365, 0.16, 0.04)
        self.assertAlmostEqual(r["mark"], round(100 * (v / prem - 1), 4), places=3)
        self.assertGreater(r["mark"], 100.0)                       # a 4% fall roughly doubles an ATM put
        self.assertAlmostEqual(r["legs"][0]["return_pct"], -4.0, places=6)   # the underlying's own return is still shown
        self.assertAlmostEqual(r["contribution_pct"], 5 / 100 * r["mark"], places=4)
        self.assertIsNone(r["single_leg_note"])

    def test_a_stated_premium_is_used_as_the_base(self):
        i, h = self._opt([100, 100, 98, 96], premium=2.0)
        r = S.score_row(i, h, "2026-01-08")
        self.assertEqual(r["option"]["premium"], 2.0)
        self.assertIn("stated by the note", r["option"]["premium_basis"])
        v = S.black_scholes("put", 96, 100, 8 / 365, 0.16, 0.04)
        self.assertAlmostEqual(r["mark"], round(100 * (v / 2.0 - 1), 4), places=3)

    def test_an_unmoved_underlying_bleeds_time_value(self):
        i, h = self._opt([100] * 8)
        r = S.score_row(i, h, "2026-01-14")
        self.assertLess(r["mark"], 0.0)
        self.assertLess(r["max_adverse"]["value"], 0.0)
        self.assertEqual(r["max_favourable"]["value"], 0.0)            # entry day

    def test_at_expiry_the_put_settles_at_intrinsic_value(self):
        i, h = self._opt([100, 99, 98, 97, 96, 95, 94, 93, 92, 90])      # Jan 5 .. Jan 16
        r = S.score_row(i, h, "2026-01-19")
        self.assertEqual(r["status"], "closed_horizon")
        self.assertEqual(r["close_date"], "2026-01-16")
        self.assertAlmostEqual(r["option"]["intrinsic_per_share"], 10.0, places=6)
        self.assertAlmostEqual(r["mark"], 100 * (10.0 / r["option"]["premium"] - 1), places=1)   # premium shown rounded
        self.assertEqual(r["option"]["state"], "settled at expiry at intrinsic value from the underlying's close")
        self.assertAlmostEqual(r["result"], r["mark"], places=6)

    def test_the_planned_close_comes_before_expiry_when_the_horizon_is_shorter(self):
        i, h = self._opt([100] * 12, expiry="2026-03-20")
        r = S.score_row(i, h, "2026-01-20")
        self.assertEqual(r["target_date"], "2026-01-26")                 # entry + 3 weeks, not the March expiry
        self.assertEqual(r["status"], "open")

    def test_an_expired_put_out_of_the_money_loses_the_whole_premium(self):
        i, h = self._opt([100, 101, 102, 102, 102, 102, 102, 102, 102, 102])
        r = S.score_row(i, h, "2026-01-19")
        self.assertAlmostEqual(r["mark"], -100.0, places=6)
        self.assertAlmostEqual(r["contribution_pct"], -5.0, places=6)

    def test_the_exit_level_on_the_underlying_still_closes_the_call(self):
        i, h = self._opt([100, 101, 102, 102, 102, 102, 102, 102, 102, 102])
        h["spx_index"] = days("2026-01-05", [100, 101, 104, 104, 104, 104, 104, 104, 104, 104, 104, 104])
        r = S.score_row(i, h, "2026-01-19")
        self.assertEqual(r["status"], "closed_invalidated")
        self.assertEqual(r["close_date"], "2026-01-07")
        self.assertGreater(r["mark"], -100.0)                               # time value remained on the day it closed
        self.assertEqual(r["invalidation"]["date"], "2026-01-07")

    def test_a_missing_vol_series_is_unscoreable_with_the_reason(self):
        i, h = self._opt([100, 99, 98], iv_series="vix9d")
        r = S.score_row(i, h, "2026-01-08")
        self.assertEqual(r["status"], "unscoreable")
        self.assertIn("vix9d", r["reason"])

    def test_a_call_is_marked_long_the_underlying(self):
        i, h = self._opt([100, 102, 104, 106], structure="call")
        i["scorecard"]["legs"][0]["side"] = "long"
        r = S.score_row(i, h, "2026-01-08")
        self.assertGreater(r["mark"], 100.0)
        self.assertEqual(r["trade_label"], "Long SPY 100 call, Jan 16")


class TestMain(unittest.TestCase):
    SPX = TestPortfolio.SPX
    def test_main_writes_the_portfolio_and_drops_the_working_path(self):
        with tempfile.TemporaryDirectory() as td:
            ip, hp, op = (os.path.join(td, n) for n in ("i.json", "h.json", "o.json"))
            json.dump({"ideas": [idea()]}, open(ip, "w"))
            json.dump({"px": {"points": [[d, v] for d, v in days("2026-01-05", [100, 110, 121])]},
                       "spx_index": {"points": [[d, v] for d, v in self.SPX[:3]]}}, open(hp, "w"))
            self.assertEqual(S.main(["--ideas", ip, "--history", hp, "--out", op, "--reviews", os.path.join(td, "none.json")]), 0)
            doc = json.load(open(op))
        self.assertIn("portfolio", doc["summary"])
        self.assertTrue(doc["portfolio_line"])
        self.assertNotIn("path", doc["scores"][0])
        self.assertIn("book", doc["scores"][0])
        self.assertAlmostEqual(doc["portfolio_line"][-1][1], doc["summary"]["portfolio"]["total_return_pct"], places=3)


if __name__ == "__main__":
    unittest.main(verbosity=2)
