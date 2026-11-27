# skills

Agent skills for [Claude Code](https://claude.com/claude-code).

## Skills

| Skill | What it does |
|---|---|
| [`coverage-matrix`](skills/coverage-matrix/SKILL.md) | Builds a feature matrix of every scenario a feature can hit, maps existing tests onto it, and ranks the gaps by risk. Also works as a test plan for features with no tests yet. |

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

```
/coverage-matrix checkout flow
```

Or just ask: "what do our tests cover for the auth middleware?" The skill writes the matrix to `docs/coverage/<feature>.md`.

## License

MIT
