# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability, please report it responsibly:

1. **Do not** open a public issue
2. Email: security@rajwanyair.dev
3. Include steps to reproduce

## Security Measures

- All user input is sanitized via `src/utils/sanitize.ts`
- No `innerHTML` with unsanitized data — `textContent` or `createElement` only
- Content Security Policy via `<meta>` tag
- Service Worker for offline integrity
- No external runtime dependencies
- All data stored locally in browser (localStorage/IndexedDB)
- Google Sheets sync uses authenticated Apps Script endpoints
