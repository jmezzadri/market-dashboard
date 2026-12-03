# Lock-up expiry (2026-12-03)

Does a stock fall around the end of its 180-day IPO lock-up? Tested for the SpaceX
Dec 8, 2026 release. Result: no edge on our data - see `results_2026-12-03.txt`.
Do not re-run this for the next large listing unless real lock-up dates (not
list date + 180 days) and delisted names are added; those are the two holes.

- `list.txt` - the 313 listings pulled (ticker:list_date); 303 had a usable window.
- `pull.py` - pulls the first 330 sessions of each from prices_eod (publishable key).
- `test.py` - the event study, baseline, splits and the short replayed with a stop.
