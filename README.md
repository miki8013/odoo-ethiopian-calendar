# Odoo Ethiopian Calendar

Ethiopian calendar support for Odoo date pickers and date fields.

When the Ethiopian calendar is turned on in Odoo's settings, date pickers show
Ethiopian months and days, and date and datetime fields show and accept Ethiopian
dates. This works for every user, whatever their interface language. Values are
always stored as standard Gregorian dates, so reports, exports and integrations
are not affected.

## Features

- **Calendar view:** the date picker shows Ethiopian months (Meskerem to Pagumen)
  with Ethiopian day numbers, and moves one Ethiopian month at a time.
- **Month names:** choose Amharic or English month names, or follow the interface language.
- **Date input:** dates are shown as DD/MM/YYYY in the Ethiopian calendar. Typed
  Ethiopian dates are converted to Gregorian before saving. Gregorian input still works.
- **Correct conversion:** day-by-day conversion checked against the browser's
  built-in Ethiopian calendar for 1990 to 2060, including the 5- and 6-day Pagume month.

## Compatibility

| Odoo version | Branch | Status                                             |
| ------------ | ------ | -------------------------------------------------- |
| 18.0         | `18.0` | Written; not yet tested in a running Odoo instance |
| 19.0         | `19.0` | Written; not yet tested in a running Odoo instance |
| 20.0         | `20.0` | Written; not yet tested in a running Odoo instance |

Each Odoo version has its own branch because the date picker code in Odoo changes
between releases. The `main` branch is a copy of `19.0`.

## Installation

Use the branch that matches your Odoo version. This installation example is for Odoo 18.0:

```bash
git clone --branch 18.0 --depth 1 https://github.com/miki8013/odoo-ethiopian-calendar.git
ln -s "$PWD/odoo-ethiopian-calendar/l10n_et_calendar" /path/to/your/custom-addons/
```

1. Add the addons folder to your Odoo addons path.
2. Update the apps list and install **Ethiopia - Calendar**.
3. Go to **Settings → Ethiopia → Calendar** and turn on **Ethiopian calendar**.
   Optionally choose the month names (Amharic, English, or follow the interface language).

## Tests

Conversion tests compare every day from 1990 to 2060 against the browser's
Ethiopian calendar:

```bash
node tests/test_ethiopian_dates.mjs
```

The Odoo side has JavaScript (Hoot) unit tests for conversion, formatting,
settings, month names, Ethiopian month selection, year navigation and disabled
adjacent-month filler days. They run with Odoo's test runner. Browser-level
integration testing of the full picker still requires a running Odoo instance.

## Known limitations

- Amharic and English month names need review by a native speaker.
- The date picker and date service are based on Odoo source and must be
  updated for each Odoo release.
- The module has not yet been tested in a running Odoo instance.

## Contributing

Issues and pull requests are welcome. Please test changes on a running Odoo
instance and include the Odoo version in your report.

## License

Licensed under the GNU Affero General Public License v3.0 or later (AGPL-3.0+).
See [LICENSE](LICENSE).

## Author

Michael Wassie (miki8013)
