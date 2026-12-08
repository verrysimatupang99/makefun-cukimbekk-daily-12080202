import assert from 'node:assert/strict';
import { WORKFLOW_FORMULA } from '../src/formula.ts';

const characterCount = [...WORKFLOW_FORMULA].length;
assert.equal(characterCount, 600, 'formula should use the full 600-character budget without exceeding it');
assert.equal(WORKFLOW_FORMULA.trim().length > 0, true, 'formula must not be blank');
assert.equal(WORKFLOW_FORMULA.includes('\n'), false, 'artifact is a single compact text');

for (const required of [
  '①',
  '②',
  '③',
  '④',
  'Pyth Hermes',
  'Jupiter Quote',
  'Helius',
  'Arkham',
  'Drift',
  'CryptoPanic',
  'GPT-5-mini',
  'Slack',
  'PagerDuty',
  'Redis',
]) {
  assert.ok(WORKFLOW_FORMULA.includes(required), `missing required operational detail: ${required}`);
}

console.log(`verify: ok (${characterCount} UTF-8 characters, ${new TextEncoder().encode(WORKFLOW_FORMULA).length} bytes)`);
