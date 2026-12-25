# Task 2: Booking Engine Bug Fixes

| Complaint | Symptom | Root cause | Fix | Verification |
| --- | --- | --- | --- | --- |
| C2 | Saturday 11 pm slot missing at Vijay Nagar | src/slots.js, openHours used the normal closing time and ignored lateClose. | Use lateClose on the specified weekdays. | test/slots.test.js: VN-C1 on a Saturday also has the late 23:00 slot |
| C3 | Thursday 5 pm cricket cost Rs 800 instead of Rs 1,400 | src/pricing.js, priceFor used hour > 17. public/format.js, formatRupees displayed paise as rupees. | Start peak pricing at hour 17 and convert paise to rupees with Indian grouping. | test/pricing.test.js: weekday box cricket: off-peak before 17:00, peak from 17:00. test/format.test.js covers money display. |
| C5 | Valid +91 phone numbers rejected | src/phone.js, normalisePhone removed only spaces and required exactly ten digits. | Remove spaces and hyphens, normalize supported prefixes and validate the remaining ten digits. | test/holds.test.js: one phone number may hold at most 2 slots at a time, however it is written. The after screenshot also shows a successful +91 hold. |

## Test results

Before fixes, 22 passed and 17 failed out of 39. After fixes, 28 passed and 11 failed out of 39. No previously passing test failed. The remaining failures concern other complaints in the full project.

## Page evidence

See docs/screenshots/ for the before and after slot list, phone validation and booking confirmation.

## What I learned

The written rules define the closing times and the exact start of peak pricing. Testing the displayed price and phone form also matters because correct API values can still be presented incorrectly.
