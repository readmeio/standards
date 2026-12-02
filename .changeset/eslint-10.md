---
"eslint-plugin-readme": major
"@readme/eslint-config": major
---

Drop ESLint 9 support and require ESLint 10.

`eslint-plugin-readme` and `@readme/eslint-config` now peer-depend on `eslint@^10`. Node.js must be `^20.19.0`, `^22.13.0`, or `>=24`, matching ESLint 10.

`eslint-plugin-react` still calls `context.getFilename()`, which ESLint 10 removed. The React config wraps that plugin with `@eslint/compat` so its rules, including `settings.react.version: "detect"`, keep working. `eslint-plugin-react` and `eslint-plugin-jsx-a11y` also still declare an ESLint 9 peer dependency. npm installs this config with a peer warning. If installation fails, point those plugins at your installed ESLint 10:

```json
{
  "overrides": {
    "eslint-plugin-jsx-a11y": {
      "eslint": "$eslint"
    },
    "eslint-plugin-react": {
      "eslint": "$eslint"
    }
  }
}
```
