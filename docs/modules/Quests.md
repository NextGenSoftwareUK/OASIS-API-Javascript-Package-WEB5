# Quests — `star.quests`

Source controller: [`QuestsController.cs`](https://github.com/NextGenSoftwareUK/OASIS/blob/main/STAR%20ODK/NextGenSoftware.OASIS.STAR.WebAPI/Controllers/QuestsController.cs)
Route prefix: `api/quests`
45 operation(s).

All methods are generated 1:1 from the controller's real `[Http*]` routes (see
[Conventions](../README.md#calling-any-endpoint)). They take a single args
object: any key matching a `{token}` in the route is substituted into the
URL; everything else becomes the query string (GET/DELETE) or JSON body
(POST/PUT).

## Methods

| Method | HTTP | Route | Route params | Query params | Body |
| --- | --- | --- | --- | --- | --- |
| `activateQuest` | POST | `api/quests/{id}/activate` | `id` | `version` | remaining args |
| `addQuestObjective` | POST | `api/quests/{id}/objectives` | `id` | – | remaining args |
| `addSubQuest` | POST | `api/quests/{id}/subquests` | `id` | – | remaining args |
| `applyQuestProgress` | POST | `api/quests/{id}/progress` | `id` | – | remaining args |
| `bindMapObjective` | POST | `api/quests/{id:guid}/bind-objective` | `id` | – | remaining args |
| `canStartQuest` | GET | `api/quests/{id}/can-start` | `id` | – | – |
| `cloneQuest` | POST | `api/quests/{id}/clone` | `id` | – | remaining args |
| `completeQuest` | POST | `api/quests/{id}/complete` | `id` | – | `completionNotes` |
| `completeQuestObjective` | POST | `api/quests/{id}/objectives/{objectiveId}/complete` | `id`, `objectiveId` | – | remaining args |
| `completeQuestObjectiveByIdentifiers` | POST | `api/quests/objectives/complete` | – | – | remaining args |
| `createIQuest` | POST | `api/quests` | – | – | remaining args |
| `createQuestWithOptions` | POST | `api/quests/create` | – | – | remaining args |
| `deactivateQuest` | POST | `api/quests/{id}/deactivate` | `id` | `version` | remaining args |
| `deleteIQuest` | DELETE | `api/quests/{id}` | `id` | – | – |
| `downloadQuest` | POST | `api/quests/{id}/download` | `id` | `version`, `downloadPath`, `reInstall` | remaining args |
| `editQuest` | POST | `api/quests/{id}/edit` | `id` | – | remaining args |
| `getAdventures` | GET | `api/quests/adventures` | – | – | – |
| `getAllIQuests` | GET | `api/quests` | – | – | – |
| `getAllQuestsForAvatar` | GET | `api/quests/all-for-avatar` | – | – | – |
| `getAllQuestsForAvatarGame` | GET | `api/quests/all-for-avatar/game` | – | – | – |
| `getFirstObjectiveActivationEvents` | GET | `api/quests/{id}/first-objective-events` | `id` | – | – |
| `getIQuest` | GET | `api/quests/{id}` | `id` | – | – |
| `getIQuestsByAvatar` | GET | `api/quests/by-avatar/{avatarId}` | `avatarId` | – | – |
| `getQuestLeaderboard` | GET | `api/quests/{id}/leaderboard` | `id` | `limit` | – |
| `getQuestRewards` | GET | `api/quests/{id}/rewards` | `id` | – | – |
| `getQuestsByStatus` | GET | `api/quests/by-status/{status}` | `status` | – | – |
| `getQuestsByStatusGame` | GET | `api/quests/by-status/{status}/game` | `status` | – | – |
| `getQuestsByType` | GET | `api/quests/by-type/{type}` | `type` | – | – |
| `getQuestStats` | GET | `api/quests/stats` | – | – | – |
| `getQuestVersions` | GET | `api/quests/{id}/versions` | `id` | – | – |
| `loadAllQuestsForAvatar` | GET | `api/quests/load-all-for-avatar` | – | `showAllVersions`, `version` | – |
| `loadQuest` | GET | `api/quests/{id}/load` | `id` | `version`, `holonType` | – |
| `loadQuestFromPath` | GET | `api/quests/load-from-path` | – | `path`, `holonType` | – |
| `loadQuestFromPublished` | GET | `api/quests/load-from-published` | – | `publishedFilePath` | – |
| `loadQuestVersion` | GET | `api/quests/{id}/version/{version}` | `id`, `version` | – | – |
| `publishQuest` | POST | `api/quests/{id}/publish` | `id` | – | remaining args |
| `reconcileInventoryProgress` | POST | `api/quests/{id}/inventory-progress` | `id` | – | remaining args |
| `removeQuestObjective` | DELETE | `api/quests/{parentId}/objectives/{objectiveId}` | `parentId`, `objectiveId` | – | – |
| `removeSubQuest` | DELETE | `api/quests/{parentId}/subquests/{subQuestId}` | `parentId`, `subQuestId` | – | – |
| `republishQuest` | POST | `api/quests/{id}/republish` | `id` | `version` | remaining args |
| `resetObjectiveProgress` | POST | `api/quests/{id}/progress/reset` | `id` | – | remaining args |
| `searchQuests` | GET | `api/quests/search` | – | `query`, `searchTerm` | – |
| `startQuest` | POST | `api/quests/{id}/start` | `id` | – | remaining args |
| `unpublishQuest` | POST | `api/quests/{id}/unpublish` | `id` | `version` | remaining args |
| `updateIQuest` | PUT | `api/quests/{id}` | `id` | – | remaining args |

## Example

```js
const star = new STARClient({ baseUrl: '...' });
star.setToken(jwtToken); // or: await star.auth.login({ username, password })

const { isError, message, result } = await star.quests.activateQuest({
    id: '<id>',
    /* ...other fields per the request body */
  });
if (isError) throw new Error(message);
console.log(result);
```
