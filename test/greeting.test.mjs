import test from 'node:test';
import assert from 'node:assert/strict';
import { greet } from '../src/greeting.mjs';
test('greet edge cases', () => {
  assert.equal(greet(null), 'Hello, world!');
  assert.equal(greet(undefined), 'Hello, world!');
  assert.equal(greet(''), 'Hello, !');
  assert.equal(greet(42), 'Hello, 42!');
  assert.equal(greet(0), 'Hello, 0!');
  assert.equal(greet({}), 'Hello, [object Object]!');
});
test('greet', () => { assert.equal(greet('Ada'), 'Hello, Ada!'); assert.equal(greet(), 'Hello, world!'); });
