---
name: jira-ticket
description: Turn a JIRA ticket (or any PRD/BRD/issue text) into an implemented feature. Use when given a ticket ID, requirement document, or feature request to build.
---

# Ticket -> feature workflow

## 1. Extract requirements

From the ticket / PRD / BRD, pull out: the user-facing outcome, the screens involved, the
data/endpoint(s), and acceptance criteria. If the API contract is unclear, state your
assumption and encode it as tolerant zod parsing (do not silently guess).

## 2. Plan

Map requirements onto the layers: entity, endpoint, use case, DTO/mapper, RTK Query
endpoint + slice, page/route. List the tests you will add at each layer.

## 3. Implement

Follow the `feature-development` skill exactly (bottom-up, tests every layer, version bump,
verify with `pnpm nx run-many -t lint typecheck test build`).

## 4. Done means

- All layers implemented and exported from barrels.
- Tests green (unit + component + Playwright smoke for the new flow).
- Version bumped in `apps/app1/lib/version.ts`.
- PR opened into `dev` **after** asking the user (see the `deploy` skill's promotion gate),
  linking the ticket and summarising what/why + test evidence.

Activation of the JIRA/Slack integrations is documented in
`Documentation/setup/integrations-jira-slack-figma.md`.
