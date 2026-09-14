import assert from 'node:assert/strict';
import { planBatch, syntheticFixtures, triageOpportunity } from './agent.mjs';

const results = planBatch(syntheticFixtures);
assert.equal(results[0].classification, 'verified-income');
assert.equal(results[1].classification, 'conditional');
assert.equal(results[2].classification, 'exclude');
assert.match(results[2].reasons.join(','), /risky-or-prohibited-language/);
assert.equal(triageOpportunity({ id: 'tiny', rewardUsd: 0.25 }).classification, 'conditional');
console.log('agents-for-humans agent tests: 5 passed');
