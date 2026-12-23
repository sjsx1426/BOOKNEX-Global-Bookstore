# Contributing to BOOKNEX

## Before a change

1. Start from `main` and create a focused feature branch.
2. Keep frontend and backend changes independent when possible.
3. Do not add fake working commerce or authentication behavior.
4. Use the existing dark design system for visible UI changes.

## Validation

Before opening a pull request:

```powershell
npm.cmd --prefix frontend run build
npm.cmd --prefix backend run db:validate
npm.cmd --prefix backend run db:generate
```

For a frontend or API change, include relevant screenshots or request evidence
in the pull request.
