# Coverage matrix: `coverage-matrix` skill

_Last updated: 2026-11-27 · Scope: `skills/coverage-matrix/` · Spec: `writing-for-agents` · Interactions: full product_

The skill run on itself. The scenarios are the writing rules the skill must follow and the situations it must handle. The "tests" are the lines in the skill that handle each one.

## Summary

| ✅ Covered | ⚠️ Partial | ❌ Missing | ➖ N/A | Coverage |
|---|---|---|---|---|
| 35 | 0 | 0 | 1 | 35 / 35 (100%) |

## Dimensions

| Dimension | Classes | Source |
|---|---|---|
| Writing rule | invocation, description, completion criteria, disclosure, co-location, single source of truth, no-op, negation, leading words, sprawl | `writing-for-agents` |
| Feature's test state | has tests, no tests, skipped, failing, mixed layers, many test files | runtime |
| Matrix state | none yet, exists, code removed | runtime |
| Request shape | one feature, several features, a diff (branch or PR) | runtime |
| Diff state | matrix exists, no matrix yet, test removed, file outside any feature | runtime |
| Scenario space | small, combinatorial explosion | runtime |
| Scope | clear, ambiguous | runtime |
| Requirement source | code, spec with no code | runtime |

## Matrix: writing rules

| ID | Scenario | Status | Evidence |
|---|---|---|---|
| CM-01 | Model-invoked, because the agent has to reach it on its own | ✅ | frontmatter |
| CM-02 | Description leads with "Coverage matrix" | ✅ | SKILL.md:3 |
| CM-03 | One trigger per branch (audit, plan, diff) | ✅ | SKILL.md:3 |
| CM-04 | Description leaves out what the body says | ✅ | SKILL.md:3 |
| CM-05 | Every step has a "Done when" | ✅ | §1–§5 |
| CM-06 | Completion criteria demand exhaustive work ("every…") | ✅ | §2, §3, §4 |
| CM-07 | Progressive disclosure | ✅ | DIMENSIONS.md, TEMPLATE.md, DIFF.md (only diff runs load it) |
| CM-08 | Co-location | ✅ | status table holds every status, including skipped and unimplemented |
| CM-09 | Single source of truth | ✅ | |
| CM-10 | No sentences that do nothing | ✅ | |
| CM-11 | Positive phrasing | ✅ | §3 "Keep unreachable combinations", "an ID names one scenario forever" |
| CM-12 | Leading words *pairwise*, *boundary-value*, *equivalence classes* | ✅ | §2, §3 |
| CM-13 | Length | ✅ | about 60 lines |
| CM-29 | Step 1 criterion is checkable | ✅ | §1 "every entry point and every test file … listed" |
| CM-30 | One leading word for test → scenario: *prove* | ✅ | intro, §4 status table |

## Matrix: situations at run time

| ID | Scenario | Status | Evidence |
|---|---|---|---|
| CM-14 | Feature has tests | ✅ | §4 |
| CM-15 | Feature has no tests: the matrix is the test plan | ✅ | description, intro |
| CM-16 | Skipped tests count as ❌ | ✅ | §4 table |
| CM-17 | Failing tests count as ⚠️ | ✅ | §4 |
| CM-18 | Each test's layer is recorded | ✅ | §1, §4 |
| CM-19 | Matrix file already exists | ✅ | §5 |
| CM-20 | Code removed: scenario retired, ID never reused | ✅ | §3, §5 |
| CM-21 | Too many combinations: pairwise, reduction stated | ✅ | §3 |
| CM-22 | Ambiguous scope: ask one question | ✅ | §1 |
| CM-23 | Spec requirement with no code is flagged unimplemented | ✅ | §2, §4 table |
| CM-24 | Unreachable combination kept as N/A | ✅ | §3 |
| CM-25 | Features tested only by manual QA | ➖ out of scope | — |
| CM-26 | Several features: one matrix each, plus an index | ✅ | intro, §5 |
| CM-27 | Many test files: subagent per file, merged results | ✅ | §4 |
| CM-28 | Unimplemented has a defined status | ✅ | §4 table |
| CM-31 | Diff mode: report only the scenarios a branch or PR touches | ✅ | SKILL.md intro → DIFF.md |
| CM-32 | A diff with no existing matrix builds the baseline first | ✅ | DIFF.md §3 |
| CM-33 | A removed or weakened test shows as a regression, listed first | ✅ | DIFF.md §3, §4 |
| CM-34 | Changed files outside every feature are listed, not dropped | ✅ | DIFF.md §2, §4 |
| CM-35 | Post to the PR only when the user asks | ✅ | DIFF.md §4 |

## Gaps (by risk)

None open. Next candidates: run the skill on a real feature and diff its matrix against one written by hand (see Notes).

## Retired

None.

## Notes

These "tests" are lines in the skill's text, not executed checks. The real test is running the skill on a feature and comparing its matrix against one written by hand.

History: round 1 (2026-11-27) took coverage from 46% to 100% of CM-01–CM-25. Round 2 added CM-26–CM-31 and left CM-31 open. Round 3 (diff mode) closed CM-31 and added CM-32–CM-35.
