import test from 'node:test';
import assert from 'node:assert/strict';
import { farewell } from '../src/greeting.mjs';
test('farewell', () => { assert.equal(farewell('Ada'), 'Goodbye, Ada!'); assert.equal(farewell(), 'Goodbye, world!'); });
