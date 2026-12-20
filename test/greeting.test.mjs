import test from 'node:test';
import assert from 'node:assert/strict';
import { greet } from '../src/greeting.mjs';
test('greet', () => { assert.equal(greet('Ada'), 'Hello, Ada!'); assert.equal(greet(), 'Hello, world!'); });

// Edge cases: these pin the current behaviour of greet().
test('greet treats null as missing', () => {
  assert.equal(greet(null), 'Hello, world!');
});

test('greet does not treat an empty string as missing', () => {
  assert.equal(greet(''), 'Hello, !');
});

test('greet converts a number to a string', () => {
  assert.equal(greet(42), 'Hello, 42!');
  assert.equal(greet(0), 'Hello, 0!');
});

test('greet stringifies an object', () => {
  assert.equal(greet({}), 'Hello, [object Object]!');
});
