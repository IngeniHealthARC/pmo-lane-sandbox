import test from 'node:test';
import assert from 'node:assert/strict';
import { greet, farewell } from '../src/greeting.mjs';
test('greet', () => { assert.equal(greet('Ada'), 'Hello, Ada!'); assert.equal(greet(), 'Hello, world!'); });
test('farewell', () => { assert.equal(farewell('Ada'), 'Goodbye, Ada!'); assert.equal(farewell(), 'Goodbye, world!'); });
