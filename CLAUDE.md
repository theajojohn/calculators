# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this is

A simple collection of calculators in plain HTML, CSS and JavaScript, with no build step and no dependencies. Live at https://theajojohn.github.io/calculators/. **Every push to `main` goes live** through GitHub Pages.

## Layout

- `index.html`: home page that links to each calculator.
- `style.css`: styles shared by every page.
- `<name>/`: one folder per calculator. `present-value/` is the example to follow:
  - `index.html`: the page and its interface code.
  - `<name>.js`: the math only, with no page code. It loads both as a browser script and through `require` in tests.
  - `<name>.test.js`: tests for the math.

## Commands

- Run all tests (Node 22 or later): `node --test`
- Run one calculator's tests: `node --test present-value/present-value.test.js`
- View the site: open `index.html` in a browser.

## Adding a calculator

1. Create its folder with the three files above.
2. Link it from the home page and add it to the table in `README.md`.
3. Run the tests before pushing.

## Working here

- Keep it simple. Prefer the smallest solution that works, and don't add a framework, build step or dependency without asking the owner.
- The owner picks which calculators to build.
- Test every formula against worked examples with known answers, including edge cases such as zero, negative and very large inputs.
- Show units, rounding and assumptions on the page. Amounts are in rupees with Indian digit grouping (`en-IN`), and are rounded only when shown.
- Use relative links, because the site is served from `/calculators/` and not the domain root.

Update this file when the layout or commands change.
