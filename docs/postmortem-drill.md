# Postmortem – Incident drill (NOT RUN)

- **Date / duration:** not applicable — no drill has been performed
- **Severity:** n/a
- **Detected by:** n/a

> **Status: the instructor-led incident drill has not happened.** This file is the prepared
> template and the collection procedure, not a record of an incident. No timeline, root cause or
> action item below is filled in, because inventing them would be a false report.

## Summary

_To be written after the drill: 2–3 sentences on what broke, who was affected and how service was
restored._

## Timeline

| Time | Event |
|------|-------|
|      | _instructor applies the fault_ |
|      | _first signal noticed (health check / logs / user report)_ |
|      | _mitigation applied_ |
|      | _service confirmed healthy_ |

## Root cause

_To be written from evidence, not from the first guess._

## How we diagnosed it

Procedure to follow during the drill:

1. `GET /health` — does it return `{ "status": "ok", "db": "ok" }` or 503?
2. Render logs, filter `"level":50` for errors; note `requestId`, `path`, `status`, `durationMs`.
3. Ask: what changed recently — deploy, environment variable, database, traffic?
4. Paste only redacted log lines into the agent and ask for ranked hypotheses **with the evidence
   for each**, then check the top one with a command. Remove secrets and personal data first.
5. Mitigate first (rollback or config fix), then find the root cause.

## Fix

_To be written after the drill._

## Action items

| Action | Owner | Due |
|--------|-------|-----|
| Run the incident drill with the instructor | Team | before Session 10 |
| Capture the log screenshot and timeline | Scribe (Ngọc An) | during the drill |
| Add any discovered failure mode to `docs/runbook.md` | Quang Anh | after the drill |

## Blameless note

The drill is a learning exercise: the goal is the timeline and the lesson, not finding a person
to blame.
