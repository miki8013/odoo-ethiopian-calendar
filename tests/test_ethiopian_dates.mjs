import assert from "node:assert/strict";

import {
    ethiopianDaysInMonth,
    ethiopianToGregorian,
    gregorianToEthiopian,
} from "../l10n_et_calendar/static/src/ethiopian_dates.js";

const formatter = new Intl.DateTimeFormat("en-u-ca-ethiopic", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    timeZone: "UTC",
});

let checkedDays = 0;

// Cross-check every Gregorian day in this interval against the runtime's
// Ethiopic calendar implementation, then verify the reverse conversion.
for (
    let timestamp = Date.UTC(1990, 0, 1);
    timestamp <= Date.UTC(2060, 11, 31);
    timestamp += 86_400_000
) {
    const date = new Date(timestamp);
    const gregorian = {
        year: date.getUTCFullYear(),
        month: date.getUTCMonth() + 1,
        day: date.getUTCDate(),
    };
    const expectedParts = Object.fromEntries(
        formatter.formatToParts(date).map((part) => [part.type, part.value])
    );
    const expected = {
        year: Number(expectedParts.year),
        month: Number(expectedParts.month),
        day: Number(expectedParts.day),
    };
    const actual = gregorianToEthiopian(
        gregorian.year,
        gregorian.month,
        gregorian.day
    );

    assert.deepEqual(
        actual,
        expected,
        `Gregorian to Ethiopian conversion failed for ${gregorian.year}-${gregorian.month}-${gregorian.day}`
    );
    assert.deepEqual(
        ethiopianToGregorian(actual.year, actual.month, actual.day),
        gregorian,
        `Ethiopian to Gregorian round trip failed for ${gregorian.year}-${gregorian.month}-${gregorian.day}`
    );
    checkedDays += 1;
}

assert.equal(checkedDays, 25_933);
assert.deepEqual(gregorianToEthiopian(2026, 9, 11), {
    year: 2019,
    month: 1,
    day: 1,
});
assert.equal(ethiopianDaysInMonth(2015, 13), 6);
assert.equal(ethiopianDaysInMonth(2019, 13), 6);
assert.equal(ethiopianDaysInMonth(2018, 13), 5);

console.log(
    `Passed: ${checkedDays.toLocaleString("en-US")} date conversions, round trips, New Year boundary, and Pagume leap-year checks.`
);
