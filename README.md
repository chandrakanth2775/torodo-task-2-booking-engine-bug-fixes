# Task 2: Booking Engine Bug Fixes

This project fixes complaints C2, C3 and C5 for the fictional Khelbaadi Turfs booking site.

## Changes

- C2 — Vijay Nagar now shows the 11 pm slot on Fridays and Saturdays.
- C3 — Peak pricing starts at 5 pm. The booking page converts paise to rupees for display.
- C5 — Indian mobile numbers with +91, spaces, hyphens and supported prefixes are normalized to ten digits.

## Verification

Before the fixes, 22 of 39 tests passed and 17 failed. After the fixes, 28 passed and 11 failed. No previously passing test failed.

The remaining failures concern other complaints in the full project. See [BUGLOG.md](BUGLOG.md) for the causes and fixes.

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

The recorded suite moved from 22/39 to 28/39 passing. Eleven tests remained failing for other complaints. See [BUGLOG.md](BUGLOG.md) for details.
