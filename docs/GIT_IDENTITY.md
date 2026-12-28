# Git identity (Aazhi repos only)

Per-repo config (does not touch global Git):

```bash
git config user.name "Surjit27"
git config user.email "128356922+Surjit27@users.noreply.github.com"
```

Verify: `git log -1 --format='%ae'`. Switch GitHub CLI with `gh auth switch --user Surjit27` before push.

Doc batches may land via **`gh pr merge`** or direct push—both target **`main`**.

Before push: `gh auth status` — active account should be **Surjit27**, not office login.

After `gh auth switch`, run `gh auth setup-git` so HTTPS push uses the same account.

Use **`main`** as the integration branch so calendar contributions count on the default branch.

*Last updated: 2026-12-28*