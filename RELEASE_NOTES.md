# AI DESIGN STUDIO V1.4 RC1 — Preview

Date: 2026-12-10
Status: Release candidate; final security QC pending. Not production.

## Version history
- V1.3: stable online/mobile command builder and existing libraries.
- V1.4 Preview: Smart Reference Library and isolated preview preferences.
- Live integration: read-only Google Sheets sync, original Drive image preview, five-minute foreground sync, connection dashboard and optional remembered database URL.
- RC1: version labels, manifest name, preview icon precache and cache-specific offline lookup.

## User-reported functional testing
- Original Image Preview: 13/13.
- Dashboard Desktop: 20/20.
- Dashboard Mobile: 35/35.
- Tablet dashboard: skipped by owner; not certified.
- RC1 changes require regression testing.

## Privacy and limitations
- OAuth access tokens and private images are held in memory; no intentional persistent storage of either.
- Database URL may be stored locally by explicit opt-in. Public fallback metadata is available offline.
- Google read-only scopes cover accessible Sheets and Drive files, not only the reference library.
- Preview and production share a web origin; separate keys and cache names are not a security boundary.
- Background timers may be throttled. Reauthorization is required after token expiry.
- Final security review and explicit deployment approval are required before production release.

## V1.4 RC2 — Security Hardened Edition
- RC1 user-reported regression verification: 11/11; cumulative reported checks: 79/79.
- RC1 backup branch: backup/v1.4-rc1-before-hardening.
- Session expiry checks on interval, focus, pageshow and visibility return; abortable requests with 30-second timeout; stale-response guards; revocation feedback; public fallback label.
- Existing app script extracted unchanged into app.js; meta CSP restricts scripts, connections and frames; inline styles remain allowed for existing UI. Offline cache updated.
- RC2 browser regression and OAuth/CSP compatibility testing pending on desktop and mobile. Tablet skipped.
- Shared origin and broad read-only OAuth scopes remain residual risks. No production merge or sharing changes.
