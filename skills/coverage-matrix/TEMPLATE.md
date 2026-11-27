# Coverage matrix template

```markdown
# Coverage matrix: <Feature name>

_Last updated: <YYYY-MM-DD> · Scope: <entry points> · Tests: <test files> · Interactions: <full product | pairwise (N of M combinations)>_

## Summary

| ✅ Covered | ⚠️ Partial | ❌ Missing | ➖ N/A | Coverage |
|---|---|---|---|---|
| 12 | 3 | 7 | 2 | 12 / 22 (55%) |

Coverage = Covered ÷ (total − N/A). Partial does not count.

## Dimensions

| Dimension | Classes | Source |
|---|---|---|
| Role | admin, member, guest | `src/auth/policy.ts:14` |
| Token state | valid, expired, revoked, missing | `src/auth/middleware.ts:30-52` |

## Matrix

| ID | Scenario | Role | Token state | … | Expected | Status | Test |
|---|---|---|---|---|---|---|---|
| AUTH-01 | Admin with valid token | admin | valid | … | 200, full payload | ✅ | `auth.test.ts:12 (unit)` |
| AUTH-02 | Guest with expired token | guest | expired | … | 401, `TOKEN_EXPIRED` | ⚠️ asserts status only | `auth.test.ts:40 (integration)` |
| AUTH-03 | Member with revoked token | member | revoked | … | 401, session purged | ❌ skipped | `auth.test.ts:61 (integration)` |
| AUTH-04 | Guest with admin-only flag | guest | valid | … | — | ➖ guests can't reach route (`router.ts:8`) | — |
| AUTH-06 | Member with MFA required | member | valid | … | 403 until MFA passes | ❌ unimplemented (spec #510) | — |

## Gaps (by risk)

1. **AUTH-03** (security): revoked token must purge session. Test: revoke, call endpoint, assert 401 and session row deleted.
2. …

## Unmapped tests

- `auth.test.ts:88` "renders logo": outside this feature's scope; belongs to layout tests.

## Retired

| ID | Scenario | Reason |
|---|---|---|
| AUTH-05 | Login via legacy SSO | Legacy SSO removed in #482 |

## Notes

<Human-written notes; preserved across updates.>
```

Keep one column per dimension when there are ≤ 6; past that, collapse the dimension columns into a single **Conditions** column (`role=guest, token=expired`) so the table stays readable.
