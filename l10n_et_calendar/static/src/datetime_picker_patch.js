/** @odoo-module **/
// Copyright (C) 2026 Michael Wassie
// License AGPL-3.0 or later (https://www.gnu.org/licenses/agpl.html).
//
// Shows the month view of the date picker in the Ethiopian calendar when the
// calendar is enabled in settings. Stored values stay Gregorian dates.

import { DateTimePicker } from "@web/core/datetime/datetime_picker";
import { isInRange, today } from "@web/core/l10n/dates";
import { localization } from "@web/core/l10n/localization";
import { session } from "@web/session";
import { patch } from "@web/core/utils/patch";
import {
    ethiopianDaysInMonth,
    ethiopianToGregorian,
    gregorianToEthiopian,
} from "./ethiopian_dates";

const { DateTime, Info } = luxon;

const DAYS_PER_WEEK = 7;
const WEEKS_PER_MONTH = 6;

// Ethiopian month names, 1 to 13. Review by a native speaker before release.
const ETHIOPIAN_MONTHS = [
    "መስከረም",
    "ጥቅምት",
    "ኅዳር",
    "ታኅሣሥ",
    "ጥር",
    "የካቲት",
    "መጋቢት",
    "ሚያዝያ",
    "ግንቦት",
    "ሰኔ",
    "ሐምሌ",
    "ነሐሴ",
    "ጳጉሜን",
];

/** @returns {boolean} true when the Ethiopian calendar is enabled in settings */
function usesEthiopianCalendar() {
    return Boolean(session.l10n_et_calendar_enabled);
}

/**
 * First day (local midnight) of the Ethiopian month containing `date`.
 * @param {DateTime} date
 */
function ethiopianMonthStart(date) {
    const e = gregorianToEthiopian(date.year, date.month, date.day);
    const g = ethiopianToGregorian(e.year, e.month, 1);
    return DateTime.local(g.year, g.month, g.day);
}

/**
 * First day of the Ethiopian month after the one starting at `start`.
 * @param {DateTime} start
 */
function nextEthiopianMonthStart(start) {
    const e = gregorianToEthiopian(start.year, start.month, start.day);
    const year = e.month === 13 ? e.year + 1 : e.year;
    const month = e.month === 13 ? 1 : e.month + 1;
    const g = ethiopianToGregorian(year, month, 1);
    return DateTime.local(g.year, g.month, g.day);
}

/** Same week start rule as the Odoo picker. */
const getStartOfWeek = (date) => {
    const { weekStart } = localization;
    return date.set({ weekday: date.weekday < weekStart ? weekStart - 7 : weekStart });
};

/**
 * Builds one Ethiopian month of the day grid, in the same shape the Odoo picker uses.
 * @param {DateTime} start first day of the Ethiopian month
 * @param {object} params picker getter params
 */
function buildEthiopianMonth(start, params, index) {
    const e = gregorianToEthiopian(start.year, start.month, start.day);
    const end = start.plus({ day: ethiopianDaysInMonth(e.year, e.month) - 1 });
    const monthRange = [start, end.endOf("day")];
    const { isDateValid, dayCellClass, maxDate, minDate, showWeekNumbers } = params;

    const weeks = [];
    const firstDay = getStartOfWeek(start);
    for (let w = 0; w < WEEKS_PER_MONTH; w++) {
        const weekDayItems = [];
        for (let d = 0; d < DAYS_PER_WEEK; d++) {
            const day = firstDay.plus({ day: w * DAYS_PER_WEEK + d });
            const range = [day, day.endOf("day")];
            const ed = gregorianToEthiopian(day.year, day.month, day.day);
            weekDayItems.push({
                id: range[0].toISODate(),
                includesToday: isInRange(today(), range),
                isOutOfRange: !isInRange(day, monthRange),
                isValid: isInRange(range, [minDate, maxDate]) && isDateValid?.(day),
                label: String(ed.day),
                range,
                extraClass: dayCellClass?.(day) || "",
            });
        }
        weeks.push({
            number: weekDayItems[3].range[0].weekNumber,
            days: weekDayItems,
        });
    }

    const daysOfWeek = weeks[0].days.map((d) => [
        d.range[0].weekdayShort,
        d.range[0].weekdayLong,
        Info.weekdays("narrow", { locale: d.range[0].locale })[d.range[0].weekday - 1],
    ]);
    if (showWeekNumbers) {
        daysOfWeek.unshift(["#", "Week numbers", "#"]);
    }

    return { id: `__month__${index}`, number: e.month, daysOfWeek, weeks };
}

patch(DateTimePicker.prototype, {
    onWillRender() {
        super.onWillRender();
        if (!usesEthiopianCalendar() || this.activePrecisionLevel?.step?.month !== 1) {
            return;
        }
        const { dayCellClass, isDateValid, range, showWeekNumbers } = this.props;
        const params = {
            isDateValid,
            dayCellClass,
            maxDate: this.maxDate,
            minDate: this.minDate,
            showWeekNumbers: showWeekNumbers ?? !range,
        };

        const starts = [ethiopianMonthStart(this.state.focusDate)];
        if (this.additionalMonth) {
            starts.push(nextEthiopianMonthStart(starts[0]));
        }
        this.title = starts.map((start) => {
            const e = gregorianToEthiopian(start.year, start.month, start.day);
            return `${ETHIOPIAN_MONTHS[e.month - 1]} ${e.year}`;
        });
        this.items = starts.map((start, i) => buildEthiopianMonth(start, params, i));
    },

    next(ev) {
        if (!usesEthiopianCalendar() || this.activePrecisionLevel?.step?.month !== 1) {
            return super.next(ev);
        }
        ev.preventDefault();
        const start = ethiopianMonthStart(this.state.focusDate);
        this.state.focusDate = this.clamp(nextEthiopianMonthStart(start));
    },

    previous(ev) {
        if (!usesEthiopianCalendar() || this.activePrecisionLevel?.step?.month !== 1) {
            return super.previous(ev);
        }
        ev.preventDefault();
        const start = ethiopianMonthStart(this.state.focusDate);
        this.state.focusDate = this.clamp(ethiopianMonthStart(start.minus({ day: 1 })));
    },
});
