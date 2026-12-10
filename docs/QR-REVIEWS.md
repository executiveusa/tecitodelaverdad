# Box QR → ritual → review → reward

Builds on PR 14's guest ritual. Date: 2026-12-10. Owner review required.

## Flow (6 steps, Spanish first, EN toggle)
1. **Scan.** Box back QR opens `/r/caja` → `/ritual?from=caja`. Single-tea codes (`/r/<slug>`) still work as in PR 14.
2. **Story.** Three cards built only from the tea's supplier reference facts (`lib/tea-story.js`): what it is, what's in it, how to brew. No invented origins or health claims.
3. **Tear the tag.** Press and hold for 1.2 s to tear; Enter or Space opens it at once (keyboard and switch users). Reveals the tea's numbered truth.
4. **Review (optional).** Stars (required to send), comment, first name, city, and a separate "you may show this on the site" box. No email asked. Saved as `pending`.
5. **Photo (optional).** Unchanged from PR 14: still local only, nothing uploaded.
6. **Reward.** Same for everyone who finishes, review or not, good or bad: private circle with early access to Edición 01 (existing waitlist RPC, source `qr:caja:<tea>` or `qr:<tea>`).

## Where reviews go
- Table `tecito.reviews` in the existing isolated `tecito` schema, written only through `tecito_submit_review` (rate limited 5 per 10 min per IP, same helper as the waitlist).
- Control Room → **Opiniones**: owner/admin sets pending / approved / hidden / rejected. Agents and viewers can read, not approve. Each change goes to `tecito.audit_log`.
- `/opiniones` shows only `approved` **and** publish-consented reviews (`tecito_public_reviews`), refreshed every 5 minutes.
- Moderate for spam, abuse or personal data, not for being negative. Hiding honest negative reviews makes the page misleading.

## Not live until
- Migration `supabase/migrations/20261210140000_tecito_reviews.sql` is **not applied**. Owner yes needed (shared Supabase). Until then the review step shows "we could not save" and the Control Room says the migration is missing. Rollback SQL is at the end of the file.
- Tested against a local Postgres 16 with stubs of the existing Tecito helpers: submit, validation, pending default, anon cannot read the table or the queue, agent cannot approve, owner approves, only consented approved reviews are public, audit rows written, rate limit trips.

## Prizes
`lib/reward.js` has `drawEnabled: false`. A random draw in Mexico generally needs a SEGOB permit (Ley Federal de Juegos y Sorteos) and published rules; check with a lawyer before turning one on. Never tie a reward to leaving a review or to what it says.

## QR code
`tools/qr/make_box_qr.py BASE_URL OUT_DIR [--proof]` makes a vector SVG (mm sized, groups `ground`, `ink`, `logo`) with the gold T monogram in the middle, error correction H, version 5, 37×37 modules, logo about 9% of the area. It decodes its own output with zxing-cpp and OpenCV at 1200, 240 and 120 px, blurred, low contrast and rotated, and exits non-zero on any miss.
- `design/qr/tecito-qr-caja-proof.*` points at `https://tecitodelaverdad.vercel.app/r/caja` and is marked PROOF. Regenerate with the owned domain before print.
- Print at 25 mm or larger, dark ink on a light ground, keep the 4-module quiet zone clear. Test on the real board and sachet stock with iPhone and Android cameras before ordering.
