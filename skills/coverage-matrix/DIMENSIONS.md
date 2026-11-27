# Dimension checklist

Axes to hunt for when extracting dimensions. Not every feature has every axis; every axis you skip should be one the feature genuinely lacks.

## Input
- **Validity**: valid, each distinct invalid reason the code checks (missing, wrong type, malformed, out of range).
- **Boundaries**: min, min−1, max, max+1, zero, empty string/list, exactly-at-limit.
- **Shape**: optional fields present/absent, null vs undefined, extra/unknown fields.
- **Content**: unicode, whitespace, very long, special characters, injection-shaped strings.
- **Cardinality**: none, one, many, more than a page.

## Actor
- **Auth**: anonymous, authenticated, expired/revoked session.
- **Role / permission**: each role the code distinguishes; owner vs non-owner of the resource.
- **Tenant**: same tenant, cross-tenant access attempt.

## State
- **Entity lifecycle**: each status the entity can be in (draft, active, archived, deleted…).
- **Pre-existing data**: none, already exists (duplicate), conflicting.
- **Idempotency**: first call, repeated call, retry after partial failure.

## Environment
- **Feature flags / config**: each flag state that changes a branch.
- **Platform**: browser, device, viewport, locale, timezone, if the feature varies by them.
- **Time**: before/after deadlines, DST, month/year boundaries, clock skew.

## Dependencies
- **Each external call** (DB, API, queue, cache): success, error, timeout, slow, malformed response.
- **Concurrency**: simultaneous requests on the same resource, race between read and write.

## Output / side effects
- **Response**: each distinct success and error shape.
- **Side effects**: DB writes, events emitted, emails sent, cache invalidated; and their absence on failure (rollback).
