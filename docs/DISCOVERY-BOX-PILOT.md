# Tecito Privé — discovery-box prototype 001
Date: 2026-12-10. Owner review required. This is a sales demonstration, not a commercial food label or manufacturing dieline.

## Physical prototype
- Lid artwork: proposed 180 × 105 mm; invitation: 180 × 90 mm.
- Eight external sample cards: 90 × 125 mm each, paired fronts and backs.
- Use sealed original supplier samples or approved food-contact packaging. Do not put printed cardstock/ink in direct contact with tea. Measure the actual box and sachets before procurement.
- Existing Tecito vector wordmark and gold T/tag monogram; Nopal ground, Cantera reverse, Oro rule and distinct blend accent.
- Test artwork and PDF were delivered privately with temporary protected Vercel QR access. Do not commit access tokens, share URLs, or print in quantity. Regenerate QR codes using the verified public domain before production.

## QR contract
Use `/r/<known-tea-slug>` on the approved, owned public host. The route redirects internally to the ritual with the selected tea. Unknown or malformed slugs fall back to the general ritual; no external redirect. Truth numbering is deterministic and bilingual.
| No. | Slug |
|---|---|
| 001 | maui-mango |
| 002 | fireberry |
| 003 | fruity-paradise |
| 004 | lavender-chamomile |
| 005 | nutty-almond-cream |
| 006 | passion-berry-jolt |
| 007 | blueberry-wild-child |
| 008 | blackberry-bellini |

## Evidence
- Application commit 31719e4d49456f306913ff128a7a228534977327; CI run 48529738863 completed successfully.
- Vercel preview deployment dpl_96MbGa1UJvUqT7orgsmN3MAzQBCG READY at that SHA.
- Authenticated HTTP probes of all eight /r routes returned 200 and the correct selected tea in server-rendered markup.
- All eight individual QR renderings with center monogram decoded correctly. All eight also decoded from the final A4 PDF rendered at 300 dpi. Physical scan on actual materials and browser interaction are still unverified.
- Private-circle registration passes source qr:<slug> to existing waitlist RPC, whose source contract was read from the database. It is an upsert, so the source reflects the latest registration rather than an immutable attribution history. No live DB writes were performed; guest ratings/media remain explicitly demonstration-only.
- No claim of supplier MOQ, food-label compliance, manufactured inventory or signed partner agreement.

## Pilot operating model
Five qualified sample kits → ten decision-maker conversations → three proposals → one paid design engagement. Proposed incremental spend ceiling USD 100, subject to actual quotes and owner approval. Reuse existing tea and sample materials. No bulk inventory, speculative manufacturing, prize activation or automatic social publishing. 
Proposed service test: USD 750 design + USD 350 QR setup + USD 149/month; separately quoted supplier order; commissions contingent on written terms.

## Release gates
CodeRabbit independent review, full browser walkthrough, live inquiry and waitlist test with approved test records, approved real product labels, production host ownership, rollback plan and owner cutover approval. Original production site remains untouched.

## Box-back QR (2026-12-10)
`/r/caja` opens the general ritual with the tea chooser and attribution `qr:caja`. Reviews, moderation and the reward are described in docs/QR-REVIEWS.md.
