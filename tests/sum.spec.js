import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { sum } from '../app/sum.js';

describe('sum', () => {
  test('should sum 2 numbers', () => {
    const result = sum(1, 1);
    assert.strictEqual(result, 2);
  });
});
