import assert from 'node:assert/strict';
import { mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { FORMULA_SECTIONS, WORKFLOW_FORMULA } from '../src/formula.ts';
import { writeEntry } from '../src/output.ts';

const characterCount = [...WORKFLOW_FORMULA].length;
assert.equal(characterCount, 600, 'formula should use the full 600-character budget without exceeding it');
assert.equal(WORKFLOW_FORMULA.trim().length > 0, true, 'formula must not be blank');
assert.equal(WORKFLOW_FORMULA.includes('\n'), false, 'artifact is a single compact text');
assert.equal(FORMULA_SECTIONS.length, 7, 'schedule plus six ordered operating stages');

let previousMarker = -1;
for (const marker of ['①', '②', '③', '④', '⑤', '⑥']) {
  const position = WORKFLOW_FORMULA.indexOf(marker);
  assert.ok(position > previousMarker, `ordered stage ${marker} missing or out of sequence`);
  previousMarker = position;
}

for (const required of [
  '05:40UTC',
  '15m扫',
  'DuckDB',
  'Helius',
  'mint/freeze权限Δ',
  'Pyth Hermes',
  'Jupiter',
  'Drift',
  'CryptoPanic',
  'QuickNode',
  'pandas',
  'GPT-5-mini',
  'Slack',
  'PagerDuty',
  'Redis',
  'slot lag>120',
  '龄:价>2m/链>10m/闻>60m',
  'Pyth/Jupiter差>.35%',
  '429守Retry-After',
  '退避3次',
  '成本≤$6/d',
  '|收益z|≥2',
  '量z≥2',
  '|鲸流|>$250k',
  '|费率|>.05%/8h',
  '价格/链上/衍生品/情绪≥2类互证+连续2扫',
  '单源=日报',
  '权Δ/攻击/宕机双源=P1',
  '深度-40%',
  'Redis按资产+根因24h去重',
  '≤12/d',
  '命中率<40%',
  '06:15未跑告警',
  '周日无触发',
  'SOL1h±5%→5m扫',
]) {
  assert.ok(WORKFLOW_FORMULA.includes(required), `missing required operational detail: ${required}`);
}

const directory = await mkdtemp(join(tmpdir(), 'solana-formula-out-'));
await writeFile(join(directory, 'keep.txt'), 'keep', 'utf8');
const target = await writeEntry(WORKFLOW_FORMULA, directory);
assert.equal(target, join(directory, 'entry.txt'), 'artifact path must be entry.txt in the supplied output directory');
assert.equal(await readFile(join(directory, 'keep.txt'), 'utf8'), 'keep', 'existing output directory contents must be preserved');
assert.equal(await readFile(target, 'utf8'), WORKFLOW_FORMULA, 'written artifact must exactly equal the formula');

console.log(`verify: ok (${characterCount} UTF-8 characters, ${new TextEncoder().encode(WORKFLOW_FORMULA).length} bytes)`);
