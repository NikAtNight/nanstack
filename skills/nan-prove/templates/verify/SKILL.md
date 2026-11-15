---
name: verify-<app>
description: Launch, drive, and capture evidence from <app> locally. Use when proving a change in <repo> or reproducing a bug in the running app.
---

# verify-<app>

<One line on what a user touches: web UI, mobile app, API, or CLI.>

## Launch

- Command: `<exact command>`
- Ports: `<port list>`
- Ready when: `<log line or URL that shows a usable app, after migrations and seed>`
- Seed data: `<command, and what it creates>`
- Test users: `<role, how to sign in, and where the credentials live. Never the credentials themselves.>`

## Doctor

`<one read-only command>` answers whether the running instance is worth driving. It checks that the process is up, that it runs this checkout, and that sign-in works.

## Drive

- Harness: `<browser automation, simulator tool, curl, or PTY>`
- Stable handles: `<labels, test ids, routes>`
- Journeys live in the [feature map](features/README.md).

## Evidence

- Save to: `<folder outside tracked files>`
- Capture the action and the resulting state, plus the side effect read back from `<database, queue, mailbox, or file>`.

## Cleanup

`<commands that stop what Launch started and remove scratch data>`. Evidence stays.

## Blocked boundaries

| Boundary | Why it cannot run locally | What unblocks it |
|---|---|---|
| `<hosted auth, real payments, real device, external mailbox>` | | |
