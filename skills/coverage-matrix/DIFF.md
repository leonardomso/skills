# Diff mode

Report the coverage of a **diff**: which scenarios a branch or PR touches, and which of those its tests leave unproven. The feature's full matrix stays the source of truth; diff mode updates it, then reports only the touched rows.

## 1. Get the diff

Use the range the user names (PR number, commit range, branch). Otherwise diff `HEAD` plus uncommitted changes against the merge-base with the default branch (`git merge-base HEAD origin/<default>`).

Done when you have the list of changed files, split into source and test files.

## 2. Map files to features

Assign each changed source file to the feature(s) whose scope (step 1 of SKILL.md) includes it. Changed test files follow the feature they exercise. Files outside every feature go in the report's **Outside any feature** list.

Done when every changed file is assigned to a feature or listed as outside.

## 3. Update each feature's matrix

- **Matrix exists** (`docs/coverage/<feature>.md`): run steps 2–4 of SKILL.md on the changed code and the changed tests only. New classes become new scenarios; changed tests get remapped.
- **No matrix yet**: run steps 1–4 on the whole feature. The diff needs a baseline to be measured against.

Mark a row **touched** when the diff changes code that creates one of its classes, or a test that proves it. Record how in a **Diff** column: `new`, `code changed`, `test changed`, `test removed`.

A touched row whose status got worse (✅ → ⚠️/❌, or ⚠️ → ❌) is a **regression**.

Done when every touched row has a status and a Diff value.

## 4. Report

Write each feature's matrix as in step 5 of SKILL.md. Then report in chat, in this format:

```markdown
## Coverage of <branch or PR>

Touched: 9 scenarios across 2 features · ✅ 5 · ⚠️ 1 · ❌ 3 · Regressions: 1

### Regressions
- **AUTH-02** (test removed): was ✅ via `auth.test.ts:40`; now nothing proves it.

### Unproven touched scenarios (by risk)
1. **AUTH-07** (new): refresh token reuse returns 401 and revokes the family. Test: …

### Outside any feature
- `scripts/seed.ts`
```

Regressions come first, then the unproven touched rows, ranked by risk as in SKILL.md. When the user asks, post the report as a PR comment.

Done when every changed file appears under a touched row or in the Outside list.
