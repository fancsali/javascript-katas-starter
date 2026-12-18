import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { subtract } from '../app/subtract.js';

describe('subtract', () => {
  test('should subtract 2 numbers', () => {
    const result = subtract(3, 1);
    assert.strictEqual(result, 2);
  });
});
