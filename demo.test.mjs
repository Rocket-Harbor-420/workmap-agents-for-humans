import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { decide, fixtures } = require('./demo.js');

assert.equal(fixtures.length, 3);
assert.equal(decide(fixtures[0]).classification, 'verified-income');
assert.equal(decide(fixtures[1]).classification, 'conditional');
assert.equal(decide(fixtures[2]).classification, 'exclude');
console.log('agents-for-humans demo tests: 3 passed');
