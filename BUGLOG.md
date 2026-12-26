# Task 2: Booking Engine Bug Fixes

| Complaint | Symptom | Root cause | Fix | Verification |
| --- | --- | --- | --- | --- |
| C2 | Saturday 11 pm slot missing at Vijay Nagar | src/slots.js, openHours used the normal closing time and ignored lateClose. | Use lateClose on the specified weekdays. | test/slots.test.js: VN-C1 on a Saturday also has the late 23:00 slot |
| C3 | Thursday 5 pm cricket cost Rs 800 instead of Rs 1,400 | src/pricing.js, priceFor used hour > 17. public/format.js, formatRupees displayed paise as rupees. | Start peak pricing at hour 17 and convert paise to rupees with Indian grouping. | test/pricing.test.js: weekday box cricket: off-peak before 17:00, peak from 17:00. test/format.test.js covers money display. |
| C5 | Valid +91 phone numbers rejected | src/phone.js, normalisePhone removed only spaces and required exactly ten digits. | Remove spaces and hyphens, normalize supported prefixes and validate the remaining ten digits. | test/holds.test.js: one phone number may hold at most 2 slots at a time, however it is written. The after screenshot also shows a successful +91 hold. |

## Test results

The first set of fixes moved the supplied suite from 22/39 to 28/39 passing. The follow-up fixes below resolve the remaining failures.

| Symptom | Root cause | Fix | Verification |
| --- | --- | --- | --- |
| Expired holds block slots and count toward the limit | Queries included all active rows regardless of expiry | Filter active holds by expiry | Hold expiry and limit tests |
| Expired or repeated confirmations create bookings | Confirmation did not check expiry or return the existing booking | Check expiry and return the original booking on retry | Confirmation tests |
| Concurrent requests can hold the same slot | Availability checks and inserts were separate operations | Use SQLite write transactions and unique booking indexes in migration 002 | Concurrent hold and database uniqueness tests |
| Notice checks depend on the server time zone | Slot start was parsed in local time | Convert IST dates with the existing time helper | Notice and grid tests |
| Weekend and special-date prices are wrong | Local weekday calculation and comparison against date objects | Use the IST weekday and a set of special dates | Pricing tests |

## Page evidence

See docs/screenshots/ for the before and after slot list, phone validation and booking confirmation.

## What I learned

The written rules define the closing times and the exact start of peak pricing. Testing the displayed price and phone form also matters because correct API values can still be presented incorrectly.
