---
"eslint-plugin-readme": minor
---

Support ESLint 10 alongside ESLint 9.

`eslint-plugin-readme` now accepts `eslint@^9 || ^10`. Rules that flag an entire file report on the first statement so an `eslint-disable` comment still applies when ESLint 10 includes leading comments in the `Program` range.
