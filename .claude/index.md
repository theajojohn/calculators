# Index of this repo

Read this instead of opening every file. Open a file only when you need to change it or need a detail that isn't here. If this index and the code disagree, trust the code and fix the index.

## Files

| File | What it holds |
| --- | --- |
| `README.md` | Public summary, table of calculators, test command |
| `CLAUDE.md` | Working rules and commands; loads this index |
| `index.html` | Home page: one `<h2>` link and one line of text per calculator |
| `style.css` | All styles, shared by every page. Colours are variables in `:root`. Fonts load from `/fonts/` on theajojohn.github.io, which is outside this repo |
| `shared.js` | Code used by more than one calculator, described below |
| `shared.test.js` | Tests of the parts of `shared.js` that don't touch the page |
| `present-value/` | Present value calculator, described below |
| `future-value/` | Future value calculator, described below |

Each calculator folder has `index.html` (page and interface code), `<name>.js` (math only) and `<name>.test.js` (tests of the math).

`style.css` classes: `.calc` (form and result side by side), `.error`, `.hint`, `.result`, `.figure` (the big number), `.notes` ("How it works").

## shared.js

Global `Shared` in the browser, `require` in tests. Load it before the calculator's own script.

- `periodRate(annual, perYear, basis)` returns the rate for one period. Rates are fractions (0.1 is 10%). `basis` is `'nominal'` or `'effective'`.
- `parseNumber(text, empty)` reads typed text, ignoring commas, spaces, `%` and currency symbols. Empty text gives `empty`, and anything that isn't a plain number gives `NaN`.
- `formatAmount(value)` shows an amount with two decimals and no currency (1,234,567.89). `decimals(value, digits)` shows any other number with up to `digits` decimals.
- `showErrors({ inputId: message })` fills each `<inputId>-error` and returns whether there were any errors.
- `readCashFlows(amountId)` reads and validates one amount input plus `payment`, `rate`, `years`, `per-year`, `basis` and `timing`. Returns `{ amount, payment, periods, whole, rate, atStart }`, or `null` after showing errors. Empty amounts count as 0, and payments need a whole number of periods.

## Calculators

### present-value

What a future amount, a series of equal payments, or both are worth today.

- **Math** (`present-value.js`): global `PresentValue` in the browser, `require` in tests.
  - `presentValue({ future, payment, rate, periods, atStart })` returns `{ single, payments, total, factor, annuity }`. `rate` is for one period and must be above -1.
- **Page** (`index.html`): inputs `future` plus those of `readCashFlows`. `update()` redraws on every change.
- **Behaviour**: results too large to compute show a message.
- **Tests**: known answers, published annuity factors, zero and negative rates, zero periods, negative amounts, very long periods.

### future-value

What an amount today, a series of equal payments, or both will grow to.

- **Math** (`future-value.js`): global `FutureValue` in the browser, `require` in tests.
  - `futureValue({ amount, payment, rate, periods, atStart })` returns `{ single, payments, total, factor, annuity }`. `rate` is for one period and must be above -1.
- **Page** (`index.html`): inputs `amount` plus those of `readCashFlows`. `update()` redraws on every change.
- **Behaviour**: results of 1e13 or more show a message, because numbers that large can't hold two decimals exactly.
- **Tests**: known answers, published factors, growing a balance period by period, undoing `presentValue`, zero periods, negative amounts, very large results.

## Keeping this index current

Update it in the same commit whenever a file, calculator, function or input is added, renamed or removed. It lives in `.claude/` because an `index.md` beside `index.html` could clash with the home page on GitHub Pages.
