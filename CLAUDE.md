# CLAUDE.md

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.

---

# Project: Portfolio Website

Personal portfolio for Christian Kyle Masangcay. Deployed at https://ckmasangcay.vercel.app/ (Vercel).

**Stack:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript 5.7 · Tailwind 3.4 · shadcn/ui (new-york, neutral) · Radix · Framer Motion · Jest + Testing Library.

## Verification (this is what "done" means here)

Principle 4 needs concrete checks. For this repo:

```
npm test          → jest, currently 1 suite / 4 tests, all passing
npm run lint      → eslint, currently 0 errors / 13 warnings
npm run build     → next build + tsc; must compile clean
```

Baselines as of the last run — a change is verified when it does not regress them.

- `npm run build` is the **only** typecheck; there is no separate `tsc` script.
- The 13 lint warnings are all `no-console` in `test-contact-api.js`, a manual
  API probe script. Pre-existing — do not "fix" them (principle 3).

## Layout

- `app/` — routes. `page.tsx` is the single-page portfolio; `resume/` and
  `resume.pdf/` serve the resume; `api/contact/route.ts` is the contact endpoint.
- `components/sections/` — page sections (hero, about, experience, projects, contact, navbar).
  These are the files to touch for content/design changes.
- `components/ui/` — generated shadcn primitives. **Do not hand-edit**; re-add via
  the shadcn CLI instead. Not where feature work belongs.
- `hooks/`, `lib/utils.ts` — shared helpers. Note `use-mobile` and `use-toast`
  exist in *both* `hooks/` and `components/ui/`; prefer `hooks/`.
- `__tests__/` — Jest tests. Coverage is collected from `components/` and `app/`.
- `@/*` path alias maps to the repo root.

## Constraints worth knowing before editing

- **CSP is defined in `next.config.mjs`**, not a header service. `connect-src`
  is `'self'` and `script-src` has no `'unsafe-eval'` in prod. Any new external
  script, font, image host, or fetch target requires updating that policy or it
  will silently break in production but work in dev.
- **`app/api/contact/route.ts` is security-sensitive.** It has a honeypot field,
  a per-instance rate limiter, and Zod validation. The rate limiter is
  deliberately a soft cap (serverless spreads state across instances) — that is
  a known tradeoff, not a bug to fix. See `SECURITY_FIXES_APPLIED.md`.
- **EmailJS secrets** come from env (`EMAILJS_*`, see `.env.example`). The route
  returns 503 rather than throwing when unset, so a missing key looks like a
  working form. Check env first when contact silently fails.
- **Package manager is pnpm.** `pnpm-lock.yaml` is the committed lockfile;
  `package-lock.json` has been removed. `pnpm-workspace.yaml` pins
  `allowBuilds` for `sharp` and `unrs-resolver` (native postinstall scripts) —
  keep it in sync if new deps need build approval (`pnpm approve-builds`).
