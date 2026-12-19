import test from 'node:test';
import assert from 'node:assert/strict';
import { greet } from '../src/greeting.mjs';
test('greet edge cases', () => {
  assert.equal(greet(null), 'Hello, world!');
  assert.equal(greet(undefined), 'Hello, world!');
  // Current behaviour: empty string does not fall back to 'world'.
  assert.equal(greet(''), 'Hello, !');
  // Non-string inputs are coerced with String().
  assert.equal(greet(42), 'Hello, 42!');
  assert.equal(greet(0), 'Hello, 0!');
  assert.equal(greet(false), 'Hello, false!');
  assert.equal(greet(true), 'Hello, true!');
  assert.equal(greet({}), 'Hello, [object Object]!');
  assert.equal(greet(['a', 'b']), 'Hello, a,b!');
});
test('greet', () => { assert.equal(greet('Ada'), 'Hello, Ada!'); assert.equal(greet(), 'Hello, world!'); });
