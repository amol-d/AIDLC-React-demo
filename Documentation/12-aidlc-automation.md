# 12 — AIDLC automation

Two AI backends are wired; **each runs only when its API key secret is present**, so you can
enable one, the other, or both.

| Backend          | Trigger                                 | Workflow                                            | Secret              |
| ---------------- | --------------------------------------- | --------------------------------------------------- | ------------------- |
| OpenAI Codex     | `@codex` in an issue/PR comment         | `.github/workflows/codex.yml`                       | `OPENAI_API_KEY`    |
| Anthropic Claude | `@claude` in an issue/PR/review comment | `.github/workflows/claude.yml`                      | `ANTHROPIC_API_KEY` |
| AI code review   | PR opened/updated                       | `openai-code-review.yml` / `claude-code-review.yml` | respective key      |

## How it works

1. A requirement arrives — an issue (use the "Feature request (mini-PRD)" template), a PR
   comment, or a JIRA/Slack trigger.
2. The agent workflow checks out the repo, sets up Node (via the `node-setup` composite
   action, reading `.nvmrc`), and runs the agent with the repo's tools.
3. The agent follows `AGENTS.md` + `.claude/skills/feature-development`: implements
   bottom-up, adds tests, bumps the version, and opens a PR into `dev`.
4. `ci.yml` runs lint/typecheck/test/build; the AI reviewer comments applying the
   `code-review` skill.
5. A human approves and merges — which deploys (see
   [13-ci-cd-and-deployment.md](13-ci-cd-and-deployment.md)).

## Enabling

Add the API key(s) as repo secrets and install the corresponding GitHub App — see
[setup/github-setup.md](setup/github-setup.md). Absent keys make the workflows skip cleanly,
so CI stays green before anything is wired.
