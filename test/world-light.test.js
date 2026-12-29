'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { PortalsModule } = require('../src/modules/Portals');

test('Our World sends site arrays, journey operations and mission visits without wrapping the body', async () => {
  const request = (method, path, opts) => ({method, path, ...opts});
  const client = new PortalsModule({request, get: (path, opts) => request('GET', path, opts)});
  const prefix = 'api/portals/';
  const command = {action: 'read', revision: 0, operationId: 'a4402713-41a2-45df-8c97-385ce3643675'};
  const visit = {action: 'Read', visitId: '9fd57af3-a405-48ed-831d-df667ce17506'};
  for (const [name, route, args, body] of [
    ['lightZones', 'light-zones', {sites: ['park', 'forest']}, ['park', 'forest']],
    ['journey', 'journey', command, command],
    ['restoreLight', 'light-mission', visit, visit]
  ]) {
    const sent = await client[name](args, {idempotencyKey: 'request-' + name});
    assert.equal(sent.method, 'POST');
    assert.equal(sent.path, prefix + route);
    assert.deepEqual(sent.body, body);
    assert.equal(sent.query, undefined);
    assert.equal(sent.idempotencyKey, 'request-' + name);
  }
  const planet = await client.readPlanetLight();
  assert.equal(planet.path, prefix + 'planet-light');
  assert.equal(planet.method, 'GET');
  const catalogue = await client.rescueCatalogueV1();
  assert.equal(catalogue.path, prefix + 'catalogue/v1');
  assert.equal(catalogue.method, 'GET');
  const one = await client.rescueCatalogueV1({id: visit.visitId});
  assert.deepEqual(one.query, {id: visit.visitId});
  assert.equal((await client.speciesV1()).path, 'api/pets/species/v1');
});
