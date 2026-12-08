[![make.fun · u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/hhhkjasfj/makefun-fix-agents/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/hhhkjasfj/makefun-fix-agents/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

Built for the [make.fun bounty](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b).

# One Sentence That Fixes Coding Agents

A single system-prompt sentence that closes the most common way coding agents
fail in production: declaring work done without ever running the project's own
checks. The entry program writes the sentence to `/output/entry.txt`.

## The sentence

> Before you claim a task is done, run the project's own build, lint, and test commands end to end and quote the failing output if any step fails — never report success from reading code alone.

## Why this one wins

Coding agents fail in predictable ways: they hallucinate APIs, silently
regress behaviour, over-engineer a fix, or burn context re-reading code they
already understood. Almost all of those failure modes share one root cause —
the agent decides it is finished by *reading* instead of *proving*. This
sentence attacks that root directly:

- **It names the exact moment to enforce**: "before you claim a task is done"
  — the checkpoint every agent already reaches, so there is no new workflow
  to remember.
- **It names the project's own commands**, not generic advice: build, lint,
  and test as the repo defines them, so there is nothing to interpret.
- **It forces evidence, not assertion**: "quote the failing output" makes a
  false "done" impossible to fake — the agent must paste real output or admit
  the failure.
- **It forbids the shortcut explicitly**: "never report success from reading
  code alone" closes the loophole agents otherwise slip through.
- **It is short enough to remember and execute**: one sentence, pasteable
  verbatim into a system prompt or `CLAUDE.md`.

## The three candidates considered

### A (chosen)

> Before you claim a task is done, run the project's own build, lint, and test commands end to end and quote the failing output if any step fails — never report success from reading code alone.

Targets the broken verification loop: agents that "verify" by re-reading their
own diff. Strongest of the three because it demands machine evidence at the
exact moment of the done-claim, and it is directly executable with no
judgement calls.

### B

> Every change you ship must be covered by a test you ran green before and after the change; if no test exists, write one first, and never ship a fix you only eyeballed.

Targets silent regressions. Good, but weaker: it assumes a test suite exists
and is fast, and "you only eyeballed" is vaguer than quoting real failing
output. It also says nothing about build or lint failures.

### C

> Do the smallest change that fixes the reported problem and nothing else — no refactors, no new abstractions, no "while I'm here" — and delete every line you added that no test exercises.

Targets over-engineering. Good discipline, but it is a scope rule, not a
correctness rule: an agent can follow it perfectly and still ship a broken
change it never ran. Verification has to come first.

## How to run

```sh
node main.ts
```

Writes the sentence to `/output/entry.txt` (no trailing newline).
