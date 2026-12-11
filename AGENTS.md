# AGENTS.md

This repo is one Claude Code plugin, `leonardomso-skills`, that ships many skills. Each skill is a folder `skills/<name>/`: a `SKILL.md` plus the sibling files it points to. The folder name is the skill name.

## Changing a skill

1. Write to the standard in the `mattpocock-skills:writing-for-agents` skill when it is installed: descriptions, completion criteria, disclosure, leading words, pruning.
2. If the skill has a matrix in `docs/coverage/<skill>.md`, update it: the situations the skill must handle are the scenarios, and the lines in the skill that handle them are the tests. Done when every new behaviour has a row and the summary counts match the rows.
3. If the skill has an eval in `evals/<skill>/`, run it. Done when its pass criteria hold, and its **Last result** section is updated. If the skill bundles a script (`skills/<skill>/scripts/`), run it on the skill's own template or examples. Done when it exits 0 and its output matches what the skill's docs say it prints.
4. New skill: add a row to the README's **Skills** table.
5. Bump `version` in `.claude-plugin/plugin.json`: minor for a new skill or a behaviour change, patch for wording. Installed copies update only when the version changes.
6. Run `claude plugin validate .`. Done when it reports `Validation passed`; the `ICON_MISSING` warning and the "CLAUDE.md at the plugin root is not loaded" warning are expected (CLAUDE.md is for working on this repo, not plugin context).

## Commits

Commit messages and PR descriptions carry no AI attribution: no `Co-Authored-By` AI trailer, no "Generated with" line.
