# Working on this site

Read `PRD.md` first. It holds the requirements, the content rules and the design.

- **Nothing goes live until the owner says so.** They are still adding features and fixing bugs in the projects. Until
  then, don't merge into `main`, deploy, or publish the resume. The launch step in `PRD.md` says what to do first.
- A number needs a source in the project it describes. Never estimate or round up.
- Never link to the code of a private project, and never name teammates.
- Personal details come from the owner of the site. Don't copy any from commits, accounts or other files.
- Blue means working and orange means failing. Use orange for nothing else.
- Run `npm run lint`, `npm run typecheck`, `npm run build` and `npm test` before you commit.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
