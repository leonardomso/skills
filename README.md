# skills

Agent skills for [Claude Code](https://claude.com/claude-code).

## Skills

| Skill | What it does |
|---|---|
| [`ask-unresolved`](skills/ask-unresolved/SKILL.md) | Asks every unresolved decision between the agent and a finished task, through to commit and PR, in Claude's interactive question dialog. Each question offers real options with the recommended one first, backed by evidence from your code or docs. Looks up facts itself, skips what's already decided, records the decisions in the task's plan file when there is one, then finishes the task on your answers. |
| [`coverage-matrix`](skills/coverage-matrix/SKILL.md) | Builds a feature matrix of every scenario a feature can hit, maps existing tests onto it, and ranks the gaps by risk. Also works as a test plan for features with no tests yet, and can report what a branch or PR leaves untested. |
| [`mobile-screen-framing`](skills/mobile-screen-framing/SKILL.md) | Designs phone app screens, as HTML mocks or in Figma, the way a photographer frames a shot: one subject per screen, placed by a frame (rule of thirds, central column, horizon, over the shoulder, masthead, rhythm, focus, in motion) on thirds guides, with the rest of the screen composed around it. Ships an HTML screen template, a script that measures mocks and audits spacing, type, color and touch targets across phone sizes, dark mode and large text, and before/after examples. |
| [`round-review`](skills/round-review/SKILL.md) | Reviews a branch in rounds: proves every intended fix landed, attacks the code to break it, hunts regressions against the base, and runs a thermo-nuclear quality audit. Fixes what each round confirms (test-first) and repeats until a round comes back clean. Run it by hand: each round starts four review agents. |
| [`thermo-nuclear-code-quality-review`](skills/thermo-nuclear-code-quality-review/SKILL.md) | An extremely strict maintainability review: abstraction quality, files growing past 1k lines, spaghetti conditionals, and "code judo" simplifications. Used as round-review's quality lens. |

## Install

As a Claude Code plugin:

```
/plugin marketplace add leonardomso/skills
/plugin install leonardomso-skills@leonardomso-skills
```

Or copy a single skill into your personal skills folder:

```sh
git clone https://github.com/leonardomso/skills
cp -R skills/skills/coverage-matrix ~/.claude/skills/
```

`round-review` reads `thermo-nuclear-code-quality-review` from its sibling folder, so copy both together. Copy `mobile-screen-framing` as a whole folder: its template, script, and examples sit beside `SKILL.md`.

## Usage

For `ask-unresolved`, say "ask me all unresolved questions" mid-task, or call it by name with `/leonardomso-skills:ask-unresolved` (plugin) or `/ask-unresolved` (copied). It asks in rounds, takes obvious defaults itself and lists them in its recap, then carries on with the task.

For `mobile-screen-framing`, ask "design the onboarding for my habit app" or "critique the framing of these screens". Claude designs each screen as an HTML mock from the skill's template (or in Figma), then checks it with `scripts/frame-check.mjs` at the smallest and largest phone, in dark mode and at the largest text size. The script needs Node 22+ and Chrome or Chromium. See [`examples/`](skills/mobile-screen-framing/examples/README.md) for screens designed with it.

For `coverage-matrix`, ask in plain language: "what do our tests cover for the auth middleware?" "plan the tests for checkout", or "what does this PR leave untested?". Claude picks it up on its own.

`round-review` and `thermo-nuclear-code-quality-review` run only when you call them by name, e.g. `/leonardomso-skills:round-review` (plugin) or `/round-review` (copied).

To call coverage-matrix by name, use `/leonardomso-skills:coverage-matrix checkout flow` when installed as a plugin, or `/coverage-matrix checkout flow` when copied into `~/.claude/skills/`.

The matrix is written to `docs/coverage/<feature>.md` in your repo. See [`docs/coverage/coverage-matrix.md`](docs/coverage/coverage-matrix.md) for a real one: the skill run on itself.

## Contributing

See [AGENTS.md](AGENTS.md). Skills with an eval keep it in `evals/<skill>/`: a fixture script, the planted problems, and the pass criteria.

## License

MIT
