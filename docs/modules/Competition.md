# Competition — `star.competition`

Source controller: [`CompetitionController.cs`](https://github.com/NextGenSoftwareUK/OASIS/blob/main/STAR%20ODK/NextGenSoftware.OASIS.STAR.WebAPI/Controllers/CompetitionController.cs)
Route prefix: `api/competition`
17 operation(s).

All methods are generated 1:1 from the controller's real `[Http*]` routes (see
[Conventions](../README.md#calling-any-endpoint)). They take a single args
object: any key matching a `{token}` in the route is substituted into the
URL; everything else becomes the query string (GET/DELETE) or JSON body
(POST/PUT).

## Methods

| Method | HTTP | Route | Route params | Query params | Body |
| --- | --- | --- | --- | --- | --- |
| `combatSprint` | GET | `api/competition/combat-sprint` | – | – | – |
| `getActiveTournaments` | GET | `api/competition/tournaments` | – | `competitionType` | – |
| `getAvailableLeagues` | GET | `api/competition/leagues/{competitionType}/{seasonType}` | `competitionType`, `seasonType` | – | – |
| `getAvatarLeague` | GET | `api/competition/league/{avatarId}/{competitionType}/{seasonType}` | `avatarId`, `competitionType`, `seasonType` | – | – |
| `getAvatarRank` | GET | `api/competition/rank/{avatarId}/{competitionType}/{seasonType}` | `avatarId`, `competitionType`, `seasonType` | – | – |
| `getLeaderboard` | GET | `api/competition/leaderboard/{competitionType}/{seasonType}` | `competitionType`, `seasonType` | `limit`, `offset` | – |
| `getMyLeague` | GET | `api/competition/my-league/{competitionType}/{seasonType}` | `competitionType`, `seasonType` | – | – |
| `getMyRank` | GET | `api/competition/my-rank/{competitionType}/{seasonType}` | `competitionType`, `seasonType` | – | – |
| `getMyStats` | GET | `api/competition/stats/{competitionType}/{seasonType}` | `competitionType`, `seasonType` | – | – |
| `joinClanCup` | POST | `api/competition/rescue-cup/{week}/clan` | `week` | – | `name` |
| `joinRescueCup` | POST | `api/competition/rescue-cup/{week}/join` | `week` | – | remaining args |
| `joinTournament` | POST | `api/competition/tournaments/{tournamentId}/join` | `tournamentId` | – | remaining args |
| `myKarmaEntries` | POST | `api/competition/my-karma-entries` | – | – | remaining args |
| `myEggEvents` | POST | `api/competition/my-egg-events` | – | – | remaining args |
| `previousRescueCup` | GET | `api/competition/rescue-cup/previous` | – | – | – |
| `publishLeagues` | PUT | `api/competition/leagues/{competitionType}/{seasonType}` | `competitionType`, `seasonType` | – | remaining args |
| `publishTournament` | PUT | `api/competition/tournaments` | – | – | remaining args |
| `rescueCup` | GET | `api/competition/rescue-cup` | – | – | – |

## Example

```js
const star = new STARClient({ baseUrl: '...' });
star.setToken(jwtToken); // or: await star.auth.login({ username, password })

const { isError, message, result } = await star.competition.combatSprint({});
if (isError) throw new Error(message);
console.log(result);
```
