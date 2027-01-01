'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { PortalsModule } = require('../src/modules/Portals');
const { CompetitionModule } = require('../src/modules/Competition');

const http = { request: (method, url, opts) => ({ method, url: url.replace(/^\//, ''), body: opts.body }) };
const id = 'c6b13bd6-6a0b-4307-bd6a-c78f79823ec6';

test('crossTime sends the turn to api/portals/cross-time with its operation and revision', async () => {
  const body = { action: 'Read', operationId: id, revision: 1 };
  const sent = await new PortalsModule(http).crossTime(body);
  assert.deepEqual(sent, { method: 'POST', url: 'api/portals/cross-time', body });
});
test('care sends the turn to api/pets/care with its operation and revision', async () => {
  const body = { action: 'Read', operationId: id, revision: 1 };
  const sent = await new PortalsModule(http).care(body);
  assert.deepEqual(sent, { method: 'POST', url: 'api/pets/care', body });
});
test('arena sends the turn to api/pets/arena with its operation and revision', async () => {
  const body = { action: 'Read', operationId: id, revision: 1 };
  const sent = await new PortalsModule(http).arena(body);
  assert.deepEqual(sent, { method: 'POST', url: 'api/pets/arena', body });
});
test('egg routes keep their own prefix', async () => {
  assert.equal((await new PortalsModule(http).incubate({ eggId: id })).url, 'api/eggs/incubate/' + id);
  assert.equal((await new CompetitionModule(http).myKarmaEntries({})).url, 'api/competition/my-karma-entries');
  assert.equal((await new CompetitionModule(http).myEggEvents({})).url, 'api/competition/my-egg-events');
});

test('Rescue Cup reads and joins as the signed-in avatar without sending an identity', async () => {
  const cup = new CompetitionModule(http);
  assert.deepEqual(await cup.rescueCup({}), { method: 'GET', url: 'api/competition/rescue-cup', body: undefined });
  assert.deepEqual(await cup.joinRescueCup({ week: '20261220' }), {
    method: 'POST', url: 'api/competition/rescue-cup/20261220/join', body: undefined
  });
});

test('competition reads scores and submits a clan name as a JSON string without URL parameters', async () => {
  const cup = new CompetitionModule({ request: (method, url, opts) => ({ method, url, ...opts }) });
  const result = await cup.joinClanCup({ week: '20261220', name: 'Sky "Stars" & Friends' });
  assert.equal(result.method, 'POST');
  assert.equal(result.url, 'api/competition/rescue-cup/20261220/clan');
  assert.equal(result.query, undefined);
  assert.equal(result.body, 'Sky "Stars" & Friends');
  assert.deepEqual(await new CompetitionModule(http).combatSprint(), {
    method: 'GET', url: 'api/competition/combat-sprint', body: undefined
  });
});

test('reads adventures for the signed-in avatar without supplying progress', async () => {
  const { QuestsModule } = require('../src/modules/Quests');
  assert.deepEqual(await new QuestsModule(http).getAdventures(), {
    method: 'GET', url: 'api/quests/adventures', body: undefined
  });
});

test('calendar and competition routes survive module regeneration', () => {
  const catalog = require('../endpoints.json');
  for (const [controller, name, verb, route] of [
    ['Quests', 'GetAdventures', 'GET', 'adventures'],
    ['Competition', 'CombatSprint', 'GET', 'combat-sprint'],
    ['Competition', 'JoinClanCup', 'POST', 'rescue-cup/{week}/clan'],
    ['Portals', 'CrossTime', 'POST', 'cross-time']
  ]) {
    const op = catalog[controller + 'Controller.cs'].ops[name];
    assert.ok(op, name);
    assert.equal(op.verb, verb);
    assert.equal(op.route, route);
  }
});

test('map quest links preserve the objective and consume only the quest id', async () => {
  const { QuestsModule } = require('../src/modules/Quests');
  const quests = new QuestsModule(http);
  const body = { objectiveId: id, gameId: 'OQUAKE', mapName: 'garden', triggerType: 'ScriptNumber', triggerValue: 1 };
  assert.deepEqual(await quests.bindMapObjective({ id, ...body }), {method:'POST', url:'api/quests/'+id+'/bind-objective', body});
  assert.equal((await quests.getAdventures()).url, 'api/quests/adventures');
});
test('cup and portal routes preserve scalar and array bodies', async () => {
  const cup = new CompetitionModule(http);
  assert.equal((await cup.previousRescueCup()).url, 'api/competition/rescue-cup/previous');
  assert.deepEqual(await cup.joinClanCup({week:'2026-W49',name:'Fern'}), {method:'POST',url:'api/competition/rescue-cup/2026-W49/clan',body:'Fern'});
  const portals = new PortalsModule(http);
  assert.equal((await portals.rescueCatalogueV1()).url, 'api/portals/catalogue/v1');
  assert.deepEqual((await portals.lightZones({sites:['park','beach']})).body, ['park','beach']);
});

test('campaign catalogue and author library are distinct and creation keeps mission order', async () => {
  const { CampaignsModule } = require('../src/modules/Campaigns');
  const client = new CampaignsModule(http);
  for (const [name, route] of [['getActiveCampaigns', 'active'], ['loadAllCampaignsForAvatar', 'load-all-for-avatar']]) {
    const request = await client[name]();
    assert.equal(request.method, 'GET');
    assert.equal(request.url, 'api/campaigns/' + route);
  }
  const body = { name: 'Rift', period: 'Eternal', startsUtc: '2027-01-01T00:00:00Z',
    missionIds: [id, '11111111-1111-4111-8111-111111111111'], sequential: true };
  assert.deepEqual(await client.createCampaign(body), { method: 'POST', url: 'api/campaigns/create', body });
});

test('campaign visibility uses the owned campaign path', async () => {
  const { CampaignsModule } = require('../src/modules/Campaigns');
  const client = new CampaignsModule(http);
  for (const action of ['publish', 'unpublish']) {
    const sent = await client[action + 'Campaign']({ id });
    assert.equal(sent.method, 'POST');
    assert.equal(sent.url, 'api/campaigns/' + id + '/' + action);
  }
});
