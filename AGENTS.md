# Frontend Agent Instructions

## Getting started

- Read `README.md`, the relevant issue and PR templates, and existing code before working. For screen work, review the corresponding Figma design and development notes.
- Before Git work, inspect the current branch, working tree, and existing issues. Preserve unrelated user changes.
- Use the pnpm version specified in `package.json` as the project package manager.

## Project structure

- Follow the feature-oriented structure. Use `pages` to compose screens, add domain-specific functionality under `features` when needed, place shared UI under `components`, and keep common API handling under `api`.
- Do not make shared components depend on a specific feature. Minimize direct imports between features and unnecessary `index.ts` files; avoid circular dependencies.
- Use TanStack Query for server state and Zustand for client state shared across screens.

## Screens and styles

- Before working on a screen, read `.cursor/rules/shared-components.mdc` and `.cursor/rules/page-layout.mdc`. Compare the Figma screen with the shared components in `src/components/ui` before writing new markup.
- Reuse shared controls and their existing variants. Use `Chip` for selection chips and `Tab` inside `TabList` for underlined tabs. Keep shared colors, heights, and border radii intact. Use `className` for layout adjustments such as width.
- If a shared component is missing, check Figma's `03 컴포넌트` before adding it to `src/components/ui`. Add it there only if it appears in that section. Keep single-screen compositions under `pages`. Confirm any proposed substitute that differs from the design with the team before implementing it.
- Check the route's `flush` setting, `AppLayout` padding, and page styles together. Avoid adding horizontal padding when the layout already provides it. For a tab screen with a full-width background, set `handle: { flush: true }` and apply padding only on the page. At the same viewport width, compare the left edges of the title and cards with those on Home.
- When replacing a shared component, update its accessibility semantics and tests together. For underlined tabs, use `tablist` and `tab` roles and expose selection through `aria-selected`. Find tabs by role and accessible name in tests. Verify that switching tabs updates both the selected state and the displayed content.
- Follow `docs/vanilla-extract.md` and existing code for styles. Use `*.css.ts` files and only the `colors` and `vars` tokens for colors and spacing. Import style files as `./Foo.css.ts`.
- Check mobile responsiveness, touch targets, content scrolling, and iOS safe areas against the README. If the README differs from the current code on screen styles or shared component behavior, follow the code and report the discrepancy in the work summary. For example, keep the shared `Tab` height and avoid overriding it on a page to meet the README's 44px guideline.

## Git and collaboration

- Follow the collaboration rules in `README.md` and the issue and PR templates in `.github/`. For new work, check for an existing issue, create one if needed, and create a working branch from an up-to-date `develop`.
- Use the `{type}/#{issue-number}` branch naming format. Do not push directly to `develop` or force-push.
- Use a commit title such as `[Feat] #12 작업 내용`, or `[Feat] 작업 내용` when there is no issue. Check `commitlint.config.mjs` and the README for allowed types and title length.
- Do not add Cursor attribution or Cursor-related trailers, such as `Co-authored-by` or `Made-with: Cursor`, to commits, PRs, or code comments. Do not assume this prohibits crediting human contributors; follow the team policy for human attribution.
- Use the PR template and describe the changes and verification results.
- Before opening a PR, incorporate changes from `develop` as described in the README. After opening it, use zero or one reviewer according to the team's agreed practice. Before merging, resolve any assigned reviewer's feedback and follow the team's merge rules.

## Verification and secrets

- Run checks relevant to the change and report the results. Before pushing, run `pnpm build`, `pnpm test`, and `pnpm lint`, and attach the verification evidence requested by the README to the PR. If a check cannot be run, record the reason and what remains unverified.
- Husky checks staged files and commit messages; it does not replace a full build, test run, or repository-wide lint.
- Do not commit `.env`, `.env.local`, `.env.*.local`, API keys, tokens, or credentials.
- If Figma behavior, an API contract, or a team decision is unclear, inspect the available materials and identify what remains undecided. Do not present mock data as an actual API integration.
