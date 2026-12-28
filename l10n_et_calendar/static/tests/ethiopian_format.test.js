/** @odoo-module **/
// Copyright (C) 2026 Michael Wassie
// License AGPL-3.0 or later (https://www.gnu.org/licenses/agpl.html).

import { describe, expect, test } from "@odoo/hoot";
import { formatDate, formatDateTime } from "@web/core/l10n/dates";
import { localization } from "@web/core/l10n/localization";
import { session } from "@web/session";
import {
    formatEthiopianDate,
    formatEthiopianDateTime,
    usesEthiopianCalendar,
} from "../src/ethiopian_format";

const { DateTime } = luxon;

/** Runs `fn` with the calendar setting and interface language set, then restores both. */
function withSettings({ enabled, language }, fn) {
    const previousEnabled = session.l10n_et_calendar_enabled;
    const previousLanguage = localization.code;
    session.l10n_et_calendar_enabled = enabled;
    localization.code = language;
    try {
        return fn();
    } finally {
        session.l10n_et_calendar_enabled = previousEnabled;
        localization.code = previousLanguage;
    }
}

describe("Ethiopian calendar setting", () => {
    const value = DateTime.local(2026, 12, 28);

    test("enabled with Amharic shows Ethiopian dates", () => {
        withSettings({ enabled: true, language: "am_ET" }, () => {
            expect(usesEthiopianCalendar()).toBe(true);
            expect(formatEthiopianDate(value)).toBe("19/04/2019");
        });
    });

    test("enabled with English also shows Ethiopian dates", () => {
        withSettings({ enabled: true, language: "en_US" }, () => {
            expect(usesEthiopianCalendar()).toBe(true);
            expect(formatEthiopianDate(value)).toBe("19/04/2019");
            expect(formatEthiopianDateTime(value)).toContain("19/04/2019");
        });
    });

    test("enabled with French also shows Ethiopian dates", () => {
        withSettings({ enabled: true, language: "fr_FR" }, () => {
            expect(formatEthiopianDate(value)).toBe("19/04/2019");
        });
    });

    test("disabled with Amharic falls back to Gregorian", () => {
        withSettings({ enabled: false, language: "am_ET" }, () => {
            expect(usesEthiopianCalendar()).toBe(false);
            expect(formatEthiopianDate(value)).toBe(formatDate(value));
            expect(formatEthiopianDateTime(value)).toBe(formatDateTime(value));
        });
    });

    test("disabled by default falls back to Gregorian", () => {
        withSettings({ enabled: undefined, language: "en_US" }, () => {
            expect(formatEthiopianDate(value)).toBe(formatDate(value));
        });
    });
});
