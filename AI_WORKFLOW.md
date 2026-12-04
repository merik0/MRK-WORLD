# AI collaboration rules for MRK-WORLD

This repository may be worked on by more than one coding assistant. These rules prevent conflicting edits and protect the stable game.

## Branches
- Never let two assistants edit the same branch at the same time.
- Keep `main` as the stable branch. Do not push experimental work directly to `main`.
- ChatGPT work uses `work/chatgpt-<short-task>`.
- Claude work uses `work/claude-<short-task>`.
- Each assistant must start from the latest `main` and open a Pull Request (PR) when its task is ready.
- If a task touches files currently being changed by the other assistant, stop and coordinate before editing.

## Responsibilities
- ChatGPT: plan features, implement assigned gameplay tasks, review diffs, and check test results.
- Claude: implement a separately assigned task on its own branch and describe changed files and tests in its PR.
- The repository owner decides whether to merge a PR. Never enable automatic merging for unreviewed AI changes.

## Required PR checks
- The mobile browser smoke test must pass.
- The Android debug APK build should pass when game/package files change.
- Review the PR diff for accidental deletions, secrets, unrelated changes, and broken asset paths.
- A passing browser test is not proof of real-device Android performance.

## Security
- Never put GitHub personal access tokens, API keys, passwords, or other secrets in chat, source files, commits, screenshots, or PR descriptions.
- Use GitHub's built-in app authorization where available. If a credential was exposed, revoke it and do not reuse it.
- Do not create or request a personal access token just to make an assistant work unless its official integration specifically requires it and the repository owner understands the scope.

## Task handoff template
Every assigned task should state:
1. Goal and acceptance criteria.
2. Files allowed to change.
3. Files that must not be touched.
4. Tests to run.
5. Branch name and PR link when complete.
