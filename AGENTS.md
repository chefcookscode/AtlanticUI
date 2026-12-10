# AtlanticUI

AtlanticUI is a copy-and-paste React UI library with a Next.js App Router documentation site. Keep UI primitives in `src/components/ui`, demos in `src/components/demos`, site components in `src/components/website`, and routes in `src/app`. Keep the live demo and copyable examples in `src/lib/code-snippets.ts` in sync when changing a documented component.

## Working on AtlanticUI

- When adding or changing a documented component, include or update its live preview in the Components overview (`/docs/components`) and its own docs page. Verify both previews along with the copyable source.

- Read [the Codex backlog](.github/codex-backlog.md) and check open PRs before choosing one Ready item. Skip items with overlapping work.
- Start from current `main` on a fresh `codex/<task>` branch. Keep the change scoped, record verification and the backlog item ID in a draft PR, and update the item in the same PR when its acceptance criteria are met. Never push directly to `main`, force-push, approve your own work, merge, or enable auto-merge.
- Use Node.js 24 and `npm ci`. Run `npm run lint` and `npm run build`. The production build checks TypeScript. Verify affected docs routes and interactions for UI changes. Report specific failures, including failures reproduced on the base branch.
- Get explicit maintainer approval before changing dependencies or the lockfile, permissions, credentials, security controls, CI or deployment configuration, or public APIs in breaking ways. A maintainer must separately approve and perform production deployment or publication.
- Keep secrets and local data out of commits and logs. Stop on quota exhaustion, permission failures, or missing approval. Record the blocker and use the existing allowance when it becomes available.
