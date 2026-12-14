# GitHub Copilot Instructions - Public Technical Portfolio

## Public Repo Privacy Rules
- This is a public professional portfolio repository. Keep every file strictly public-safe.
- Never include personal street addresses, phone numbers, personal email addresses (use GitHub no-reply only), non-public social handles, internal HR details, or unverified certifications.
- Keep any private blocklist words strictly outside this repository (in GitHub Actions Secrets, never in source files or docs).
- Verified public education/location facts: NSCC Associate of Science (May 20, 2026, 3.61 GPA, Cum Laude); WGU B.S. Cybersecurity and Information Assurance (Expected 2027); Triangle, Inc. (Stoneham, MA).

## Engineering Standards
- Preserve WCAG AA contrast in both Dark and Light themes.
- Never assign fetched or untrusted data via `innerHTML`; build DOM nodes with `textContent` and validate URLs (`https:` only).
- Handle fetch errors and missing data gracefully in live status/feed cards.
- Run `node scripts/privacy-check.js` and verify `0` hits before every commit and push.
- No em dashes anywhere in copy.
