---
name: ask-unresolved
description: Unresolved questions: put every decision still blocking the task to the user as multiple-choice questions, each with a recommended option, then finish the task on the answers. Use when the user asks for your unresolved or open questions.
---

# Ask unresolved

Find every **unresolved** decision between you and a finished task, put them to the user with the `AskUserQuestion` tool, then finish the task on the answers.

A decision is unresolved when only the user can make it (scope, behaviour, naming, a trade-off, an approach) and nothing has settled it yet. Already settled:

- anything the user decided earlier in the conversation,
- anything the project's instructions decide (`AGENTS.md`, `CLAUDE.md`, contributing docs),
- anything a fact decides. Facts are yours to find: read the code, the docs, or a command's output, and the question either answers itself or becomes a sharper decision.

## 1. Collect

Walk the task from where it stands to done, through the finish line: every remaining step, every file still to change, every acceptance criterion, then tests, commit, PR, and release steps such as a version bump. At each point, note what you would otherwise guess, including assumptions you already made without asking.

Sort each one:

- **Default**: every option leads to the same work, or the code or project docs already point to one answer (an existing pattern, a documented convention). Take it and list it in the recap, where the user can overrule it.
- **Question**: everything else. Taste, trade-offs, and scope belong to the user, however obvious your pick feels.

Bundle small related questions (a few names, a few config values) into one question whose options each settle the whole set.

For each question, write 2–4 options, each a real **contender** the user could reasonably pick. Put your **recommendation** first, and give it a reason backed by **evidence**: the `file:line`, the existing pattern, or the doc line it rests on. Add a preview when the options are code, layouts, or configs worth comparing side by side.

Done when every remaining step to done is settled, a default, or covered by a question.

## 2. Ask

Ask in **rounds**. A round holds every question whose answer doesn't hang on another open question: the **frontier**. Ask the whole frontier, most consequential first, across as many `AskUserQuestion` calls as it takes. A question that depends on an answer waits for the next round, rewritten in light of that answer.

If `AskUserQuestion` is unavailable, ask in chat: a numbered list, each question with lettered options and your recommendation marked.

Done when the frontier is empty: every question answered, and no answer has opened a new one.

## 3. Finish

Recap in one list, a line each: the user's decisions, then the defaults you took. If the task has a plan or spec file, record the same list there, so the decisions outlive the conversation. Then finish the task on them.

Decisions keep surfacing while you work. Put each new unresolved one to the user the same way, through `AskUserQuestion` with a recommendation, and carry on once it's answered.

If step 1 found nothing unresolved, say so in one line and carry on.

Done when the task is finished on the user's decisions, or one of them ends the work (the user chose to stop or rescope).
