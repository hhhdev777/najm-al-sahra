// Release check: rebuild the IU Arena package, run every check, then make sure the rebuilt arena/ is committed.
// Run: npm run release      (npm test runs the same checks without looking at git; --no-tests only rebuilds and looks at git)
'use strict'
const { execFileSync, spawn, spawnSync } = require('child_process')
const path = require('path')
const ROOT = path.join(__dirname, '..')
if (spawnSync(process.execPath, [path.join(ROOT, 'tools/build-arena.js')], { cwd: ROOT, stdio: 'inherit' }).status !== 0) process.exit(1)
const run = f => new Promise(done => {
  const p = spawn(process.execPath, [path.join(ROOT, f)], { cwd: ROOT, env: { ...process.env, ARENA_BUILT: '1' } }); let out = ''
  p.stdout.on('data', d => { out += d }); p.stderr.on('data', d => { out += d }); p.on('close', code => { console.log(`\n===== ${f}\n${out.trim()}`); done(code === 0) })
})
;(async () => {
  if (!process.argv.includes('--no-tests'))   // side by side in small groups, so the computer is not overloaded
    for (const group of [['tests/arena-check.js', 'tests/iu-check.js', 'tests/online-check.js'], ['tests/lang-check.js'], ['tests/parity-check.js'], ['tests/atlas-check.js'], ['tests/view3d-check.js'], ['tests/team-check.js'], ['tests/demo-check.js']]) {
      const good = await Promise.all(group.map(run)), bad = group.filter((_, i) => !good[i])
      if (bad.length) { console.error(`\nStopped: ${bad.join(', ')} failed.`); process.exit(1) }
    }
  if (process.argv.includes('--test-only')) return console.log('\nEvery check passed.')
  const changed = execFileSync('git', ['status', '--porcelain', '--', 'arena/'], { cwd: ROOT, encoding: 'utf8' }).trim()
  if (changed) { console.error('\nRelease check: the rebuilt arena/ differs from the last commit. Commit the arena/ folder with your change:\n' + changed); process.exit(1) }
  console.log('\nRelease check passed: arena/ matches the game files and every check passed.')
})()
