import { SCHEDULE_AND_UNIVERSE } from './schedule.ts';
import { INGEST } from './ingest.ts';
import { VALIDATION_AND_RESILIENCE } from './resilience.ts';
import { FEATURES_AND_MODEL } from './features.ts';
import { DECISION_RULES } from './decision.ts';
import { ALERTING } from './alerting.ts';
import { REVIEW_LOOP } from './review.ts';

export const FORMULA_SECTIONS = [
  SCHEDULE_AND_UNIVERSE,
  INGEST,
  VALIDATION_AND_RESILIENCE,
  FEATURES_AND_MODEL,
  DECISION_RULES,
  ALERTING,
  REVIEW_LOOP,
] as const;

export const WORKFLOW_FORMULA = FORMULA_SECTIONS.join('');
