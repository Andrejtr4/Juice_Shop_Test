// Beide Varianten gemeinsam testen; den Bericht der jeweiligen Runde separat sichern.
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const round = process.argv[2];
if (!['1', '2'].includes(round)) process.exit(2);
const cli = require.resolve('@playwright/test/cli');
const files = round === '1' ? ['tests/human/runde1.spec.ts', 'tests/ai/runde1.spec.ts'] : ['tests/human', 'tests/ai'];
const result = spawnSync(process.execPath, [cli, 'test', ...files, '--project=reference', '--project=challenge'], { stdio: 'inherit' });
if (result.error) { console.error(result.error); process.exit(2); }
const dir = path.join('berichte', 'runde' + round); fs.mkdirSync(dir, { recursive: true });
for (const name of ['playwright-report', 'results.json']) {
  if (fs.existsSync(name)) fs.cpSync(name, path.join(dir, name), { recursive: true, force: true });
}
console.log('Bericht gesichert: ' + dir + ' (erneuter Lauf derselben Runde ersetzt ihn).');
process.exit(result.status ?? 2);
