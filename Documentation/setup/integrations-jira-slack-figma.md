# Setup — JIRA / Slack / Figma integrations

These integrations ship as **inert workflow templates** under `.github/workflow-templates/`.
They are not active until copied into `.github/workflows/` and given the required secrets —
so the repo stays green out of the box.

## JIRA (`jira-sync.yml`)

Creates/links a JIRA issue for GitHub issues labelled `jira` and comments the key back.

1. Copy `jira-sync.yml` into `.github/workflows/`.
2. Add secrets: `JIRA_BASE_URL`, `JIRA_USER_EMAIL`, `JIRA_API_TOKEN`, `JIRA_PROJECT_KEY`.
3. A JIRA ticket can then drive the `jira-ticket` skill (mention `@codex`/`@claude` on the
   synced issue).

## Slack (`slack-notify.yml`)

Posts deploy/rollout results to a Slack channel.

1. Copy `slack-notify.yml` into `.github/workflows/`.
2. Add `SLACK_WEBHOOK_URL` (or `SLACK_BOT_TOKEN` + channel).
3. Optionally, wire an inbound Slack command to open a GitHub issue with `@codex`/`@claude`
   to take requirements from Slack.

## Figma (`figma-mcp-snippet.yml`)

A snippet showing how to extend the `claude.yml` agent with the Figma MCP server so the agent
can read frames/design tokens when implementing UI.

1. Merge the snippet's steps into `claude.yml`.
2. Add `FIGMA_ACCESS_TOKEN` and configure the Figma MCP server.
3. Reference a Figma file/frame URL in the issue for the agent to pull design details.

Each template has a header comment listing its exact activation steps.
