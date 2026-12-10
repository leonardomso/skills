---
name: ask-unresolved
description: Put every unresolved question blocking the current task to the user as multiple-choice questions, each with a recommended option, then carry on with the answers. Use when the user asks for your open or unresolved questions, or says "ask me" before you continue or finish an implementation.
---

# Ask unresolved

Collect every **open question** that stands between you and a finished task, put them to the user through the `AskUserQuestion` tool, then finish the work with the answers.

An open question is a **decision** only the user can make: scope, behaviour, naming, a trade-off, an approach. Facts are yours to find. When a question hinges on something in the code, the docs, or a command's output, look it up first; it either answers itself or turns into a sharper decision.

## 1. Collect

Walk the task from where it stands to done: every remaining step, every file still to change, every acceptance criterion. At each one, list what you would otherwise guess at. Include the assumptions you already made silently; each is an open question until the user confirms it.

For each question, prepare:

- **2–4 options**, distinct and mutually exclusive. The tool adds "Other" itself.
- **Your recommendation**, placed first, with " (Recommended)" at the end of its label.
- **A description per option**: what choosing it means and what it costs.
- **A preview** when the options are code, layouts, or configs worth comparing side by side.

Drop any question whose answer you would follow no matter what the user says; it is a default, so state it in your final reply instead.

Done when every remaining step to done is either clear or covered by a question.

## 2. Ask

Send the questions with `AskUserQuestion`, at most 4 per call. Write each one to stand alone: the user may see only the dialog, so name the file, feature, or finding it is about and why it matters. Keep each `header` to 12 characters or fewer. Use `multiSelect` only when the options truly combine.

Order questions into **rounds** by dependency. A round holds the questions whose answers don't depend on another open question. Ask a question that hangs on an earlier answer in a later round, rewritten in light of that answer. More than 4 independent questions take several calls, most consequential first.

If `AskUserQuestion` is unavailable, ask in chat instead: a numbered list, each question with its lettered options and your recommendation marked.

Done when every question has an answer, and no answer has raised a new one.

## 3. Continue

Recap the decisions in a short list, one line each. Then return to the task and finish it with those decisions. When a choice leaves something to undo (a file to delete, a dependency to drop), handle it as part of the work.

If step 1 found nothing open, say so in one line and continue the task.

Done when the task is finished on the user's decisions, or a decision itself ends the work (the user chose to stop or rescope).
