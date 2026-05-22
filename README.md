# 🧹 git-sweep

**Sweep away stale git branches with a single command.**

Every developer accumulates dozens of merged, forgotten branches. `git-sweep` cleans them up in one go.

<p align="center">
  <img src="https://img.shields.io/npm/v/git-sweep" alt="npm">
  <img src="https://img.shields.io/npm/dt/git-sweep" alt="downloads">
  <img src="https://img.shields.io/github/stars/hongzhongfei/git-sweep" alt="stars">
  <img src="https://img.shields.io/github/license/hongzhongfei/git-sweep" alt="license">
</p>

## Quick Start

```bash
# No install needed
npx git-sweep
```

Or install globally:

```bash
npm install -g git-sweep
git-sweep
```

## Usage

```bash
git-sweep                    # List merged branches safe to delete
git-sweep --clean            # Delete them (with confirmation)
git-sweep --clean --force    # Delete without confirmation
git-sweep --clean --remote   # Also prune remote-tracking branches
git-sweep --dry-run          # Preview only, no changes
```

## What It Does

1. Scans your repo for branches already merged into `main`/`master`
2. Skips protected branches: `main`, `master`, `develop`, `staging`, `release`
3. Skips your current branch
4. Shows what's safe to delete
5. Deletes with `--clean` flag

## Example

```
$ git-sweep

🔍  Scanning branches...

📋  Found 4 merged branches safe to delete:

    ──  fix/login-bug
    ──  feature/dark-mode
    ──  chore/update-deps
    ──  wip/refactor-api

💡  Run "git-sweep --clean" to delete these 4 branches.
```

## Why git-sweep?

- **Safe by default** — never deletes without you confirming
- **Skips protected branches** — won't touch main/master/develop/staging
- **No dependencies** — uses only built-in Node.js
- **One command** — no memorizing git branch flags

## Support

If `git-sweep` saves you time, consider supporting its development:

<p align="center">
  <a href="https://ko-fi.com/hongzhongfei">
    <img src="https://img.shields.io/badge/Ko--fi-Buy%20me%20a%20coffee-ff5e5b?logo=ko-fi&style=for-the-badge" alt="Ko-fi">
  </a>
  &nbsp;
  <a href="https://github.com/sponsors/hongzhongfei">
    <img src="https://img.shields.io/badge/GitHub-Sponsor-ea4aaa?logo=github&style=for-the-badge" alt="GitHub Sponsors">
  </a>
</p>

## License

MIT
