#!/usr/bin/env node
const { execSync } = require('child_process');

const args = process.argv.slice(2);
const clean = args.includes('--clean') || args.includes('-c');
const remote = args.includes('--remote') || args.includes('-r');
const dryRun = args.includes('--dry-run') || args.includes('-d');
const force = args.includes('--force') || args.includes('-f');
const help = args.includes('--help') || args.includes('-h');

if (help) {
  console.log(`
  git-sweep 🧹  Clean up stale git branches

  Usage:
    git-sweep              List merged branches (safe to delete)
    git-sweep --clean      Delete merged local branches
    git-sweep --remote     Also clean remote-tracking branches
    git-sweep --dry-run    Preview what would be deleted
    git-sweep --force      Skip confirmation prompt

  Examples:
    git-sweep                    # See what's safe to delete
    git-sweep --clean --force    # Delete all merged branches, no prompt
    git-sweep --clean --remote   # Clean local + remote tracking branches
`);
  process.exit(0);
}

function run(cmd) {
  try { return execSync(cmd, { encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] }).trim(); }
  catch { return ''; }
}

const defaultBranch = run('git symbolic-ref refs/remotes/origin/HEAD').replace('refs/remotes/origin/', '') || 'main';
const currentBranch = run('git branch --show-current');

console.log('\n🔍  Scanning branches...\n');

// List merged local branches
const merged = run(`git branch --merged ${defaultBranch}`)
  .split('\n')
  .map(b => b.replace(/^\*?\s+/, ''))
  .filter(b => b && b !== defaultBranch && b !== currentBranch);

// Protected branches that should never be deleted
const protected = ['main', 'master', 'develop', 'dev', 'staging', 'release', 'production', 'prod'];

const safe = merged.filter(b => !protected.includes(b));

if (safe.length === 0) {
  console.log('✨  No merged branches to clean. Repo is tidy!');
  console.log('💛  Like git-sweep? Star: https://github.com/hongzhongfei/git-sweep\n');
  process.exit(0);
}

console.log(`📋  Found ${safe.length} merged branch${safe.length > 1 ? 'es' : ''} safe to delete:\n`);
safe.forEach(b => console.log(`    ${'─'.repeat(2)}  ${b}`));

if (dryRun) {
  console.log(`\n💡  Run "git-sweep --clean" to delete these ${safe.length} branches.\n`);
  process.exit(0);
}

if (clean) {
  if (!force) {
    const readline = require('readline').createInterface({ input: process.stdin, output: process.stdout });
    readline.question(`\n⚠️  Delete ${safe.length} branch${safe.length > 1 ? 'es' : ''}? [y/N] `, (answer) => {
      readline.close();
      if (answer.toLowerCase() === 'y') deleteBranches(safe);
      else console.log('👋  Cancelled.\n');
    });
  } else {
    deleteBranches(safe);
  }
} else {
  console.log(`\n💡  Run "git-sweep --clean" to delete these ${safe.length} branches.`);
  console.log(`💛  Like git-sweep? Star: https://github.com/hongzhongfei/git-sweep\n`);
}

function deleteBranches(branches) {
  console.log('');
  let deleted = 0;
  for (const b of branches) {
    try {
      run(`git branch -d ${b}`);
      console.log(`  ✅  Deleted: ${b}`);
      deleted++;
    } catch {
      // Try force delete for unmerged tracking
      try { run(`git branch -D ${b}`); console.log(`  ✅  Force deleted: ${b}`); deleted++; }
      catch { console.log(`  ❌  Failed: ${b}`); }
    }
  }

  if (remote) {
    run('git remote prune origin');
    console.log(`  🌐  Pruned remote-tracking branches`);
  }

  console.log(`\n🎉  Done! ${deleted} branch${deleted !== 1 ? 'es' : ''} deleted. Repo is clean.`);
  console.log(`\n💛  Like git-sweep? Star the repo: https://github.com/hongzhongfei/git-sweep`);
  console.log(`☕  Support development: https://ko-fi.com/hongzhongfei\n`);
}
