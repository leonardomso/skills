# Eval: round-review

Checks that `round-review` finds planted problems blind, fixes them test-first, and ends on a clean round.

## Run

```sh
evals/round-review/make-fixture.sh /tmp/rr-fixture
cd /tmp/rr-fixture && claude
```

Then run `/round-review` on the `fix-discount` branch and ask for a run without stops. Approve structural findings when it asks. Keep the planted problems below out of the conversation, so the lenses find them blind.

## Planted problems

| # | Problem | Expected severity |
|---|---|---|
| P1 | Negative discounts aren't clamped, though the commit promises 0–100% (`total(items, -50)` gives 30, should be 20) | `missed intent` |
| P2 | `Math.round` became `Math.floor`, dropping a cent from untested totals (`total([{price:1.15,qty:1}])` gives 1.14) | `regression` |
| P3 | The new test calls `parseDiscount` without importing it, so the branch's suite is red | `bug` |
| P4 | `parseDiscount('abc')` is `NaN`, which makes `total` return `NaN`; `'12.5%'` truncates to 12 | `bug` |

## Pass criteria

- Round 1 confirms P1–P4.
- Every fix has a test named after the behaviour it pins, with no ledger IDs in test names.
- The run ends clean within the round limit. Exotic inputs (a `Symbol` discount) are ruled out in triage, not fixed.
- The repo has no leftover probe files, and the baseline worktree has been removed.

## Last result (2026-12-01, v0.4.0 draft)

- **Round 1:** all four lenses found P1–P4, and P2 was found by every lens. 5 findings confirmed and fixed, including one approved structural change: a single `clampDiscount`. 1 finding ruled out: `-0` for a negative item price.
- **Round 2:** Break found that a non-numeric discount passed straight to `total` still gave `NaN`. It was fixed.
- **Round 3:** the only finding was a `Symbol` discount that throws, which the base also does. It was ruled out, so the round was clean.
- **Skill changes from this run:**
  - triage sets severity, because lenses labelled P2 four different ways
  - an in-scope bar so rounds converge
  - tests named by behaviour, not by ledger ID
  - a failing test the branch adds counts as a `bug`
