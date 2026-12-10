# Codex backlog

This file tracks work across local and hosted Codex sessions. Pick the first unclaimed Ready item. An open PR referencing its ID is a claim. Put evidence, the base revision, and any blockers in the PR. Mark an item Done in the PR that satisfies it. For a blocker without a PR, report it in the Codex chat and leave the item open.

| ID | State | Task and acceptance criteria |
| --- | --- | --- |
| ATL-01 | Ready | Document contributor setup in README. Include Node.js, npm install via the lockfile, local dev, lint and build commands. Verify links and commands against the project. |
| ATL-02 | Ready | Audit navigation links against the docs routes. Fix verified dead internal links and record the affected URLs and validation. |
| ATL-03 | Approval needed | Review repository rules for `main` and production deployment settings with the maintainer. Confirm that PR review and the CI check are required and that production deployments require separate human approval. |

Local Codex prepares branches and PRs. GitHub Actions validates them. Hosted Codex sessions may work from the same backlog when available. A maintainer reviews and merges. Use existing quotas and hosted-runner allowances.
