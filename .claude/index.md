# Index of this repo

Read this instead of opening every file. Open a file only when you need to change it or need a detail that isn't here. If this index and the code disagree, trust the code and fix the index.

## Files

| File | What it holds |
| --- | --- |
| `README.md` | Public summary, table of calculators, test command |
| `CLAUDE.md` | Working rules and commands; loads this index |
| `index.html` | Home page: one `<h2>` link and one line of text per calculator |
| `style.css` | All styles, shared by every page. Colours are variables in `:root`. Fonts load from `/fonts/` on theajojohn.github.io, which is outside this repo |
| `present-value/` | Present value calculator, described below |

Each calculator folder has `index.html` (page and interface code), `<name>.js` (math only) and `<name>.test.js` (tests of the math).

`style.css` classes: `.calc` (form and result side by side), `.error`, `.hint`, `.result`, `.figure` (the big number), `.notes` ("How it works").

## Calculators

### present-value

What a future amount, a series of equal payments, or both are worth today.

- **Math** (`present-value.js`): global `PresentValue` in the browser, `require` in tests.
  - `periodRate(annual, perYear, basis)` returns the rate for one period. Rates are fractions (0.1 is 10%). `basis` is `'nominal'` or `'effective'`.
  - `presentValue({ future, payment, rate, periods, atStart })` returns `{ single, payments, total, factor, annuity }`. `rate` is for one period and must be above -1.
- **Page** (`index.html`): inputs `future`, `payment`, `rate`, `years`, `per-year`, `basis`, `timing`. `read()` parses an input, `update()` validates and redraws on every change, and `rupees()` formats money.
- **Behaviour**: empty amounts count as 0. Payments need a whole number of periods. Results too large to compute show a message.
- **Tests**: known answers, published annuity factors, zero and negative rates, zero periods, negative amounts, very long periods.

## Keeping this index current

Update it in the same commit whenever a file, calculator, function or input is added, renamed or removed. It lives in `.claude/` because an `index.md` beside `index.html` could clash with the home page on GitHub Pages.
