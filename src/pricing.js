// Slot prices in paise. booking-rules.md section 2.
import { readFileSync } from 'node:fs';
import { weekdayOf } from './ist.js';

const BASE_PAISE = {
  box_cricket: { offPeak: 80000, peak: 140000, late: 100000 },
  football_5: { offPeak: 100000, peak: 160000, late: 100000 },
};

const SPECIAL_DATES_FILE = new URL('../data/special-dates.json', import.meta.url);

// The office restarts the server after editing the special dates.
const special = JSON.parse(readFileSync(SPECIAL_DATES_FILE, 'utf8'));
const specialDates = new Set(special.dates.map(({ date }) => date));

/** Price in paise of the one-hour slot starting at `hour` (IST) on `date` (YYYY-MM-DD). */
export async function priceFor(pitch, date, hour) {
  const table = BASE_PAISE[pitch.sport];
  let price = table.offPeak;
  if (hour >= 17) price = table.peak;
  if (hour >= 23) price = table.late;

  const day = weekdayOf(date);
  if (day === 'Sun' || day === 'Sat' || specialDates.has(date)) {
    price += special.surchargePaise;
  }
  return price;
}
