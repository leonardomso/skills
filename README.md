# skills

Agent skills for [Claude Code](https://claude.com/claude-code).

## Skills

| Skill | What it does |
|---|---|
| [`coverage-matrix`](skills/coverage-matrix/SKILL.md) | Builds a feature matrix of every scenario a feature can hit, maps existing tests onto it, and ranks the gaps by risk. Also works as a test plan for features with no tests yet, and can report what a branch or PR leaves untested. |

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

## Usage

Ask in plain language: "what do our tests cover for the auth middleware?" "plan the tests for checkout", or "what does this PR leave untested?". Claude picks the skill up on its own.

To call it by name, use `/leonardomso-skills:coverage-matrix checkout flow` when installed as a plugin, or `/coverage-matrix checkout flow` when copied into `~/.claude/skills/`.

The matrix is written to `docs/coverage/<feature>.md` in your repo. See [`docs/coverage/coverage-matrix.md`](docs/coverage/coverage-matrix.md) for a real one: the skill run on itself.

## Contributing

See [AGENTS.md](AGENTS.md).

## License

MIT
