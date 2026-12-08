import { createHash } from 'node:crypto';
import { WORKFLOW_FORMULA } from './src/formula.ts';
import { writeEntry } from './src/output.ts';

const characterCount = [...WORKFLOW_FORMULA].length;
if (characterCount < 1 || characterCount > 600 || WORKFLOW_FORMULA.trim().length === 0) {
  throw new Error(`workflow formula must be 1..600 non-blank characters, got ${characterCount}`);
}

const target = await writeEntry(WORKFLOW_FORMULA);
const sha256 = createHash('sha256').update(WORKFLOW_FORMULA, 'utf8').digest('hex');
console.log(`${target}: ${characterCount} chars, sha256 ${sha256}`);
