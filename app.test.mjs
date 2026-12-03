import assert from 'node:assert/strict';
import test from 'node:test';
import { clockWalk } from './app.mjs';

test('multiples of four visit three positions on a twelve position clock', () => {
  assert.deepEqual(clockWalk(12, 0, 4), { divisor: 4, length: 3, positions: [0, 4, 8, 0] });
});

test('negative jumps wrap correctly and preserve the starting residue class', () => {
  assert.deepEqual(clockWalk(12, 2, -4).positions, [2, 10, 6, 2]);
});

test('a zero jump returns immediately and a coprime jump visits the full clock', () => {
  assert.deepEqual(clockWalk(11, 5, 0), { divisor: 11, length: 1, positions: [5, 5] });
  assert.equal(new Set(clockWalk(11, 5, 3).positions).size, 11);
});

test('rejects invalid starts and jumps', () => {
  assert.throws(() => clockWalk(12, 12, 4), RangeError);
  assert.throws(() => clockWalk(12, 2, .2), RangeError);
});
