// Release check: rebuild the IU Arena package, run every check, then make sure the rebuilt arena/ is committed.
// Run: npm run release   (pass --no-tests to only rebuild and check that arena/ is committed)
'use strict'
const { execFileSync, spawnSync } = require('child_process')
const path = require('path')
const ROOT = path.join(__dirname, '..')
const run = (file, args = []) => spawnSync(process.execPath, [path.join(ROOT, file), ...args], { cwd: ROOT, stdio: 'inherit' }).status === 0
if (!run('tools/build-arena.js')) process.exit(1)
if (!process.argv.includes('--no-tests'))
  for (const t of ['tests/arena-check.js', 'tests/iu-check.js', 'tests/parity-check.js', 'tests/online-check.js'])
    if (!run(t)) { console.error(`\nRelease stopped: ${t} failed.`); process.exit(1) }
const changed = execFileSync('git', ['status', '--porcelain', '--', 'arena/'], { cwd: ROOT, encoding: 'utf8' }).trim()
if (changed) { console.error('\nRelease check: the rebuilt arena/ differs from the last commit. Commit the arena/ folder with your change:\n' + changed); process.exit(1) }
console.log('\nRelease check passed: arena/ matches the game files and every check passed.')
