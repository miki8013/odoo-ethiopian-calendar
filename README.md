# Odoo Ethiopian Calendar

Ethiopian calendar support for Odoo date pickers and date fields.

When the interface language is Amharic, date pickers show Ethiopian months and
days, and date and datetime fields show and accept Ethiopian dates. Values are
always stored as standard Gregorian dates, so reports, exports and integrations
are not affected.

## Features

- **Calendar view:** the date picker shows Ethiopian months (Meskerem to Pagume)
  with Ethiopian day numbers, and moves one Ethiopian month at a time.
- **Date input:** dates are shown as DD/MM/YYYY in the Ethiopian calendar. Typed
  Ethiopian dates are converted to Gregorian before saving. Gregorian input still works.
- **Correct conversion:** day-by-day conversion checked against the browser's
  built-in Ethiopian calendar for 1990 to 2060, including the 5- and 6-day Pagume month.

## Compatibility

| Odoo version | Branch | Status                                             |
| ------------ | ------ | -------------------------------------------------- |
| 18.0         | `18.0` | Written; not yet tested in a running Odoo instance |
| 19.0         | `19.0` | Planned                                            |
| 20.0         | `20.0` | Planned                                            |

Each Odoo version has its own branch because the date picker code in Odoo changes
between releases.

## Installation

1. Copy the `l10n_et_calendar` folder into your Odoo addons path.
2. Update the apps list and install **Ethiopia - Calendar**.
3. Set your user's language to Amharic. The Ethiopian calendar appears in date fields.

## Tests

Conversion tests compare every day from 1990 to 2060 against the browser's
Ethiopian calendar:

```bash
node tests/test_ethiopian_dates.mjs
```

The Odoo interface itself is not covered by automated tests yet.

## Known limitations

- Amharic month names are pending review by a native speaker.
- The date picker and date service are based on Odoo 18.0 source and must be
  updated for each Odoo release.
- Only the Amharic interface turns the calendar on; there is no setting for it yet.

## Contributing

Issues and pull requests are welcome. Please test changes on a running Odoo
instance and include the Odoo version in your report.

## License

Licensed under the GNU Affero General Public License v3.0 or later (AGPL-3.0+).
See [LICENSE](LICENSE).

## Author

Michael Wassie (miki8013)
