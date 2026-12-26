# Task 2: Booking Engine Bug Fixes

This project fixes booking issues for the fictional Khelbaadi Turfs booking site.

## Changes

- C2 — Vijay Nagar now shows the 11 pm slot on Fridays and Saturdays.
- C3 — Peak pricing starts at 5 pm. The booking page converts paise to rupees for display.
- C5 — Indian mobile numbers with +91, spaces, hyphens and supported prefixes are normalized to ten digits.
- Hold expiry, booking retries and concurrent requests now respect the booking rules.
- Slot notice checks and weekend and special-date pricing use IST regardless of the server time zone.

## Verification

Run `npm test` for the supplied tests and regression tests. Replay the recorded days with `npm run replay -- data/replay-2026-11-28.jsonl` and `npm run replay -- data/replay-2026-12-05.jsonl`. See [BUGLOG.md](BUGLOG.md) for the causes and fixes.

## Screenshots

- [Before: slot list](docs/screenshots/before-slots.png)
- [Before: rejected phone number](docs/screenshots/before-phone.png)
- [After: slot list](docs/screenshots/after-slots.png)
- [After: successful hold](docs/screenshots/after-phone.png)
- [After: confirmed booking](docs/screenshots/after-confirmed.png)

## Run locally

Use Node.js 22.13 or newer. No package installation is needed.

    npm test
    npm run demo

Open http://localhost:3000/?pitch=VN-C1&date=2026-12-19 to inspect the Saturday slots.

## Reviewer walkthrough

This focused debugging exercise covers three reported booking issues.

| Issue | Fix | Evidence |
| --- | --- | --- |
| C2 | Respect late closing on Fridays and Saturdays | Slot tests and screenshots |
| C3 | Start peak pricing at 17:00 and display paise as rupees | Pricing and formatting tests |
| C5 | Normalize supported Indian phone formats | Hold tests and screenshots |

The follow-up fixes address the remaining hold, pricing and slot availability failures. The self-check replay verifies each expected response.
