# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this is

A simple collection of calculators. The repo is at the starting point: there is no calculator code, language, framework, build step or test setup yet.

## Working here

- Keep it simple. Prefer the smallest solution that works, and add a dependency only when it clearly earns its place.
- The owner picks the calculators and the stack. If a task depends on a choice that hasn't been made, ask or propose one instead of assuming it.
- Keep each calculator self-contained, with its math separate from its interface so the math can be tested alone.
- Check every formula against worked examples with known answers, including edge cases such as zero, negative and very large inputs.
- State units, rounding and any assumptions where the user of the calculator can see them.

## Keeping this file current

When the first calculator lands, replace the "starting point" note above with the real stack, the folder layout, and the exact commands to run and test the code. Record only what the repo actually contains.
