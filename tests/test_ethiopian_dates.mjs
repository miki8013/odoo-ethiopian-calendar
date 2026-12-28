import { gregorianToEthiopian, ethiopianToGregorian, ethiopianDaysInMonth } from "../l10n_et_calendar/static/src/ethiopian_dates.js";
const fmt = new Intl.DateTimeFormat("en-u-ca-ethiopic", { year: "numeric", month: "numeric", day: "numeric", timeZone: "UTC" });
let bad = 0, n = 0;
// Compare every day from 1990 to 2060 against the built-in Ethiopian calendar.
for (let t = Date.UTC(1990, 0, 1); t <= Date.UTC(2060, 11, 31); t += 86400000) {
  const d = new Date(t);
  const g = [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()];
  const parts = Object.fromEntries(fmt.formatToParts(d).map(p => [p.type, p.value]));
  const expected = [Number(parts.year), Number(parts.month), Number(parts.day)];
  const got = gregorianToEthiopian(...g);
  n++;
  if (got.year !== expected[0] || got.month !== expected[1] || got.day !== expected[2]) {
    if (bad < 5) console.log("MISMATCH", g, "got", got, "expected", expected);
    bad++;
  }
  // Round trip back to Gregorian.
  const back = ethiopianToGregorian(got.year, got.month, got.day);
  if (back.year !== g[0] || back.month !== g[1] || back.day !== g[2]) { if (bad < 5) console.log("ROUNDTRIP", g); bad++; }
}
console.log("days checked:", n, "failures:", bad);
console.log("Dec 28 2026 ->", gregorianToEthiopian(2026, 12, 28));
console.log("Pagume days 2015 (leap), 2019:", ethiopianDaysInMonth(2015, 13), ethiopianDaysInMonth(2019, 13));
