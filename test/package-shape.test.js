'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');

test('one module can be imported on its own, without the others', () => {
  const before = new Set(Object.keys(require.cache));
  const { GamesModule } = require('@oasisomniverse/web5-api/modules/Games');
  const { HttpClient } = require('@oasisomniverse/web5-api/client/http');
  assert.ok(new GamesModule(new HttpClient({ baseUrl: 'https://api.test' })));
  const loaded = Object.keys(require.cache).filter(f => !before.has(f) && f.includes(`${path.sep}modules${path.sep}`));
  assert.equal(loaded.length, 1);
});
