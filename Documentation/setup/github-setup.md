# Setup — GitHub (secrets, branch protection, AI apps)

## Repo secrets

| Secret                     | Used by                                | Required for                      |
| -------------------------- | -------------------------------------- | --------------------------------- |
| `OPENAI_API_KEY`           | `codex.yml`, `openai-code-review.yml`  | `@codex` agent + review           |
| `ANTHROPIC_API_KEY`        | `claude.yml`, `claude-code-review.yml` | `@claude` agent + review          |
| `FIREBASE_SERVICE_ACCOUNT` | `deploy-*.yml`                         | CI-triggered App Hosting rollouts |
| `FIREBASE_PROJECT_ID`      | `deploy-*.yml`                         | ditto                             |

Add via **Settings → Secrets and variables → Actions**. Each workflow is guarded by a
key-presence check, so absent secrets make jobs skip (CI stays green) rather than fail.

## AI GitHub Apps

- **Claude**: install the Claude GitHub App on the repo and add `ANTHROPIC_API_KEY`. The
  `claude.yml` workflow must exist on the default branch to be triggerable.
- **Codex**: add `OPENAI_API_KEY`; `codex.yml` runs the Codex CLI on `@codex` mentions.

Both can be enabled simultaneously — each activates only when its key is present.

## Branch protection

Protect `dev`, `preprod`, `main`:

- Require a PR before merging (no direct pushes).
- Require the `ci.yml` checks to pass.
- (Recommended) require a review — the AI reviewer comments, a human approves.

## Branches

Create `dev` and `preprod` from `main` and set `dev` as the default branch for day-to-day
work. Feature branches target `dev`; promotions go `dev → preprod → main`.
