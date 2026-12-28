/** @odoo-module **/
// Copyright (C) 2026 Michael Wassie
// License AGPL-3.0 or later (https://www.gnu.org/licenses/agpl.html).

import { describe, expect, test } from "@odoo/hoot";
import { formatDate, formatDateTime, parseDate } from "@web/core/l10n/dates";
import { localization } from "@web/core/l10n/localization";
import {
    formatEthiopianDate,
    formatEthiopianDateTime,
    parseEthiopianDate,
    usesEthiopianCalendar,
} from "../src/ethiopian_format";

const { DateTime } = luxon;

/** Runs `fn` with the interface language code set to `code`, then restores it. */
function withLanguage(code, fn) {
    const previous = localization.code;
    localization.code = code;
    try {
        return fn();
    } finally {
        localization.code = previous;
    }
}

describe("Ethiopian date formatting follows the interface language", () => {
    const value = DateTime.local(2026, 12, 28);

    test("Amharic uses the Ethiopian calendar", () => {
        withLanguage("am_ET", () => {
            expect(usesEthiopianCalendar()).toBe(true);
            expect(formatEthiopianDate(value)).toBe("19/04/2019");
        });
    });

    test("English falls back to Odoo's Gregorian formatting", () => {
        withLanguage("en_US", () => {
            expect(usesEthiopianCalendar()).toBe(false);
            expect(formatEthiopianDate(value)).toBe(formatDate(value));
            expect(formatEthiopianDateTime(value)).toBe(formatDateTime(value));
        });
    });

    test("French and other languages fall back as well", () => {
        withLanguage("fr_FR", () => {
            expect(formatEthiopianDate(value)).toBe(formatDate(value));
            expect(parseEthiopianDate(formatDate(value))).toEqual(parseDate(formatDate(value)));
        });
    });

    test("Gregorian input is still parsed normally in English", () => {
        withLanguage("en_US", () => {
            const parsed = parseEthiopianDate("12/28/2026");
            expect(parsed.year).toBe(2026);
            expect(parsed.month).toBe(12);
            expect(parsed.day).toBe(28);
        });
    });
});
