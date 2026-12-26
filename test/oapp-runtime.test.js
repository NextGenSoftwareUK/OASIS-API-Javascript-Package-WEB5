'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { OAPPsModule } = require('../src/modules/OAPPs');

test('OAPP registration and readback address exactly the same release', async () => {
  const api = new OAPPsModule({ request: (method, path, options) => ({ method, path, options }) });
  const id = '63b681aa-80a7-4944-9d84-a186e0ac796e';
  const release = { id, versionSequence: 3 };
  const deploy = await api.deployOAPPRuntime(release, { idempotencyKey: 'registration-3' });
  const status = await api.getOAPPRuntime(release);
  assert.equal(deploy.method, 'POST');
  assert.equal(status.method, 'GET');
  assert.equal(deploy.path, status.path);
  assert.equal(status.path.replace(/^\//, ''), 'api/oAPPs/' + id + '/runtime/3');
  assert.equal(deploy.options.idempotencyKey, 'registration-3');
});
