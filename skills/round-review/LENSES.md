# Lens briefs

One brief per lens, for the subagent that runs it. The four run in parallel on the same checkout, so leave it as you found it: write probe tests and scripts in a temporary directory outside the repo, and run them against the repo by absolute path.

Each lens reports its findings as rows:

- **severity**: from the table in SKILL.md
- **where**: `file:line`
- **finding**: what is wrong, in one sentence
- **reproduction**: a command, input, or test that shows the problem. Quality findings carry a proposed change instead. Any other finding without a reproduction is a hunch; report it under a separate **Hunches** heading.

Report every problem you find, including ones outside your lens; triage sets the final severity.

## Intent: did the branch do everything it set out to do?

Run each intent item's proof against the branch, and against the baseline worktree, where a bug-fix proof should fail. An item whose proof fails on the branch, or holds only in some cases, is a `missed intent`; name the cases where it fails. A proof that passes on the baseline too proves nothing; report it as a `missed intent` with a sharper proof. For new behaviour, the baseline simply lacks it, which counts as failing there.

## Break: can the new code be broken?

Be the adversary, within reason: attack with what a real user, caller, or upstream system could send. Put language-level oddities (a `Symbol` where a number is expected, null-prototype objects, throwing getters) under Hunches. Get the scenario list from the coverage-matrix skill in diff mode, then drive every touched scenario through the real code: probe tests, scripts, or the running app. On top of that, try hostile input:

- boundary values, empty and huge collections, malformed data
- concurrent calls and repeated calls
- failing, slow, or odd responses from dependencies
- operations in an unexpected order

When the diff touches UI and the break-ui skill is installed, run it too. Each failure you can reproduce is a `bug`.

## Regression: did anything that worked before stop working?

Run the test suite, type check, lint, and build, and compare with the baseline. A test the branch adds that fails is a `bug`; report it too. Then exercise behaviour the diff reaches beyond the intent list (callers of changed functions, shared modules, config) and compare it with the same calls in the baseline worktree. Anything that works on the base and fails on the branch is a `regression`.

## Quality: is the code well built?

Read the thermo-nuclear review at the absolute path the orchestrator gives you, and apply that review to the target range. Its presumptive blockers are `structural`; everything else it raises is a `nit`. For each `structural` finding, include the restructure it proposes, in place of a reproduction.
