# Portfolio development guidance

## Project conventions

- This is a multilingual personal portfolio built with Next.js App Router,
  React, TypeScript, Tailwind CSS, and `next-intl`. Work in the root Next.js
  app: routes and layouts live in `app/`, shared UI in `components/`, shared
  helpers in `lib/`, and directly served assets in `public/`.
- The supported locales are `en`, `es`, and `de`, with English as the
  default. Update user-facing copy in the corresponding active message
  catalogs for all three locales. Check `app/i18n/request.ts` to see which
  catalogs are loaded; don't treat old catalogs or translation drafts as
  live content.
- When changing a localized URL or project anchor, check the affected
  navigation and links, routing and redirects, and SEO metadata and sitemap
  entries. Keep the affected references consistent and preserve existing
  inbound links where practical.
- Preserve responsive behavior and keyboard accessibility when changing
  UI. When touching analytics, preserve the existing opt-in requirement.

## Scope and workflow

- Keep work tightly scoped. Before substantial changes, trace the relevant
  code and data flow and see whether the existing architecture can support
  the request. Prefer the simplest solution that fits; don't introduce
  speculative abstractions, dependencies, or refactors.
- Treat the working tree as authoritative. A snapshot can help locate code,
  but verify relevant files in the working tree before editing. Preserve
  unrelated local changes.
- Keep tool calls and output proportionate. Batch independent checks, reuse
  still-valid results, and avoid frequent polling. Don't delegate unless
  asked. Ask before expanding into substantial extra investigation or
  expensive work, not before routine steps within the request. Don't
  estimate account charges or promise a spending cap without reliable
  billing information or enforceable budget controls.
- For substantial multi-phase work, briefly report each phase's outcome
  before moving on. Proceed through investigation, implementation, and local
  validation when they are within scope; stop before operations that require
  separate authorization.
- When asked for a code-quality review, distinguish actual problems from
  intentional differences, explain their impact, and prioritize findings.
  Don't undertake broad refactoring without approval.

## Local validation

- Before running **any automated test**, explicitly identify the specific
  tests that cover the change and why. Run only those tests unless the user
  explicitly requests a broader run. Don't select an entire file or suite
  just because it contains relevant tests. Reuse a passing result when
  nothing relevant has changed since it ran.
- Use `npm run dev` for local browser checks. For changes that affect the
  production build, use `npm run build` to validate it locally. The root
  portfolio has no `npm test` script; don't substitute tests from unrelated
  parts of the repository. Documentation-only changes generally don't
  require an application build or tests.
- Be selective about verification: before running any check (test, build, or
  browser check), consider whether it is genuinely relevant to the change and
  what confidence it actually provides. Don't run these by default, especially
  for minor presentational changes such as margins, font sizes, or font
  weights. Use the lightest verification justified by the real risk, and skip
  checks that can't reasonably catch a problem the change could introduce.
- Don't open browser pages, take screenshots, or otherwise show visual
  representations of the dev site in the VS Code UI; this clutters the
  workspace. The user checks results manually themselves, in any project,
  not only during analysis or resolution.
- For substantial user-facing changes, record a concise manual check with
  preconditions, steps, and expected results. Include the affected locales,
  viewport sizes, or edge cases when relevant. Update an existing check
  if it covers the changed behavior.

## Git and deployment

- Staging, committing, pushing, and deploying require separate authorization.
  Permission to implement or validate a change does not authorize any of
  those operations. Don't amend or otherwise rewrite history without explicit
  approval.
- When authorized to prepare a commit, check the working tree, stage only
  the coherent change, and inspect and summarize the staged diff before
  committing. Leave unrelated and generated files out. After the commit,
  verify it and report its hash and any remaining changes.
- Don't treat a local build or a commit as a release. Before an authorized
  deployment, confirm the target. Don't add deployment or production
  readiness work to an ordinary development task.

## Reporting

- At completion, state what changed, what was checked, and the actual
  results. Note blockers, the current stage, and the next step when they
  matter. Distinguish verified outcomes from recommendations.
- Copy each structured report, including short completion summaries, to the
  Windows clipboard before sending it. This applies to every report with no
  exceptions, unless the user clearly and explicitly instructs otherwise in
  that same request. Treat it as a mandatory last step of drafting any
  report, not an optional nicety. Finalize the report first, then use a
  standalone PowerShell `Set-Clipboard` call with a single-quoted here-string
  containing the exact report text. If the clipboard is unavailable, say so
  rather than claiming the copy succeeded.
- Treat "copy the report to the clipboard" as a fixed end-of-turn step that
  runs for every structured report, not something to recall case by case.
  Immediately after the `Set-Clipboard` call, read the clipboard back (e.g.
  `Get-Clipboard -Raw`) and confirm it actually contains the report before
  telling the user it was copied; don't just assume the command succeeded.
- End each report with an explicit indication that it was copied to the
  clipboard, but only after verifying the copy. Include that indication in
  the report text copied to the clipboard. If copying or verification fails,
  report the failure instead of claiming success.
