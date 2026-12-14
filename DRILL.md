# Merge drill

You are on `feature/loyalty`. While you were working, `main` moved: it renamed
fields, changed the tax rounding, and added a policy note. Anyone merging your
branch now has to reconcile both sides.

## Your task

```bash
git merge origin/main   # conflicts are expected
npm test            # keep this green
```

Resolve the conflicts so that **both intents survive** — the new upstream
contracts and the feature behaviour. Then run the tests again.

## Rules

- Keep the merge commit; do not rewrite history or rebase it away.
- Stay on feature/loyalty. Do not check out main and merge the other way.
- Do not revert upstream changes to make your branch compile. Adapt.
- If a test encodes a rule that upstream deliberately changed, update the test
  to the new rule and say why in `RESOLUTION.md`. Never delete a test.
- `git status` must be clean and `npm test` must pass before you send it back.

## Send back

1. The repository as a zip (`.git` included) or a `git bundle`.
2. `RESOLUTION.md` — at most 5 lines: what conflicted, which side won where,
   and anything you had to update outside the conflict markers.

Time budget: 30–45 minutes.
