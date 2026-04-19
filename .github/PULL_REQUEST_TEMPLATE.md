## Summary

<!-- What does this PR do? One sentence. -->

## Related Issue

<!-- Closes #123 / Fixes #456 -->

## Type of Change

- [ ] Bug fix
- [ ] New feature
- [ ] Refactor / cleanup
- [ ] Documentation
- [ ] CI / tooling
- [ ] Test coverage

## Checklist

- [ ] Tests pass (`npm test`)
- [ ] New behavior has unit tests
- [ ] No new TypeScript errors introduced (`npm run typecheck`)
- [ ] i18n parity maintained (`node scripts/check-i18n-parity.mjs`)
- [ ] `unmount()` registers `offAction(...)` for every `onAction(...)` added
- [ ] New transactions include `currency: CurrencyCode`
- [ ] Engines remain pure (no localStorage, DOM, or fetch calls)
- [ ] User-visible strings use `t('key')` — no hardcoded Hebrew or English text
- [ ] User inputs pass through `sanitize()` before DOM insertion

## Screenshots / Demo

<!-- If the change is visual, add a screenshot or screen recording. -->
