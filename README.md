# calculators
A simple collection of calculators

Live at https://theajojohn.github.io/calculators/

| Calculator | Folder |
| --- | --- |
| Present value | `present-value/` |
| Future value | `future-value/` |

Plain HTML, CSS and JavaScript with no build step. Each calculator has its own folder, with its math in a separate file from its page. `style.css` and `shared.js` (rates, reading inputs, showing numbers) are used by all of them.

Run the tests with Node 22 or later:

```
node --test
```
