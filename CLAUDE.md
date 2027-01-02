# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this is

A simple collection of calculators in plain HTML, CSS and JavaScript, with no build step and no dependencies. Live at https://theajojohn.github.io/calculators/. **Every push to `main` goes live** through GitHub Pages.

## Where things are

The index below describes every file, so don't read through the whole repo to find your way around.

@.claude/index.md

## Commands

- Run all tests (Node 22 or later): `node --test`
- Run one calculator's tests: `node --test present-value/present-value.test.js`
- View the site: `python3 -m http.server`, then open http://localhost:8000/

## Adding a calculator

1. Create its folder with the three files listed in the index, using `present-value/` as the example.
2. Link it from the home page and add it to `README.md` and `.claude/index.md`.
3. Run the tests before pushing.

## Working here

- Keep it simple. Prefer the smallest solution that works, and don't add a framework, build step or dependency without asking the owner.
- The owner picks which calculators to build.
- Test every formula against worked examples with known answers, including edge cases such as zero, negative and very large inputs.
- Show units, rounding and assumptions on the page. Amounts are rounded only when shown.
- Numbers use the international format (1,234,567.89) with no currency symbol or name, unless the calculator involves foreign exchange. Format them with `formatAmount` and `decimals` from `shared.js`, and keep any other shared display code there too.
- Use relative links, because the site is served from `/calculators/` and not the domain root.

Update this file when the commands or rules change, and `.claude/index.md` when the files change.
