# Tecito de la Verdad — repository context

Tecito is an editorial, bilingual Next.js tea-edition site, with authenticated control and agent routes. The repository is the source of truth for its frontend, business rules, working contracts, evidence, and rollback. Preserve edition identity and owner-controlled systems. Do not treat claims about actual customers, sales or deployments as verified without evidence.

## Route to the current task
- Public landing experience and language preference: app/page.js, app/layout.js, components/experience.js, and lib/locale-preference.js.
- Business rules and forms: lib/business-rules.js and components/business-forms.js.
- Agent status/log and control: app/api/agent/status/route.js, app/api/agent/log/route.js and app/control/page.js. Inspect only the relevant route; never access secrets or production customer records without the required authority.
- Dependency, build and proof: package.json, package-lock.json, tests/, and .github/workflows/ci.yml.
- Governance: ICMR.yaml and .vibe/skills/workflows/INDEX.md metadata. Select only the relevant on-demand workflow body and record a bounded intent, spec, proof and rollback.

Source changes require a verified base, real ready Bead claim, tests and build, appropriate audit, independent exact-head review and owner authority. Release and live verification are distinct from source proof. Roll back only the bounded change by reverting its exact commit; restore a prior deployment only through the owner-controlled release process.

## Portable setup (reviewed pin)
House version 3.1.0, exact upstream commit 3dc1b1de56e262afe990584c6f9c4d9c2780d4c2. The small vendored files in .vibe are copied from that pin, preserving licenses and provenance. The registry/index is metadata; optional workflow bodies are not installed here. Resolve them at the recorded commit on demand; never update the pin in the middle of a task. Do not use the legacy installer that emits schemaVersion:2 instead of ICMR 1.0.

Validate this contract via `node .vibe/icmr-validate.mjs .` and the JSON schema .vibe/icmr.schema.json. Check routing paths; verify actual readiness with `node .vibe/skills/vibe-engineering/scripts/preflight.mjs .`. If a fresh isolated checkout has no Beads ledger, use authorized pinned Beads 0.50.3 and only in the new workspace initialize `bd --sandbox init --backend sqlite --prefix tecito --setup-exclude --skip-hooks --skip-merge-driver`. Confirm real ready task, claim it and record evidence. No auto-sync or global settings; local .beads data must not enter Git. Existing ledgers must be preserved, not initialized again.
