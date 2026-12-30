# Campaigns — `star.campaigns`

Source controller: [`CampaignsController.cs`](https://github.com/NextGenSoftwareUK/OASIS/blob/main/STAR%20ODK/NextGenSoftware.OASIS.STAR.WebAPI/Controllers/CampaignsController.cs)
Route prefix: `api/campaigns`
5 operation(s).

All methods are generated 1:1 from the controller's real `[Http*]` routes (see
[Conventions](../README.md#calling-any-endpoint)). They take a single args
object: any key matching a `{token}` in the route is substituted into the
URL; everything else becomes the query string (GET/DELETE) or JSON body
(POST/PUT).

## Methods

| Method | HTTP | Route | Route params | Query params | Body |
| --- | --- | --- | --- | --- | --- |
| `createCampaign` | POST | `api/campaigns/create` | – | – | remaining args |
| `getActiveCampaigns` | GET | `api/campaigns/active` | – | – | – |
| `loadAllCampaignsForAvatar` | GET | `api/campaigns/load-all-for-avatar` | – | – | – |
| `publishCampaign` | POST | `api/campaigns/{id}/publish` | `id` | – | remaining args |
| `unpublishCampaign` | POST | `api/campaigns/{id}/unpublish` | `id` | – | remaining args |

## Example

```js
const star = new STARClient({ baseUrl: '...' });
star.setToken(jwtToken); // or: await star.auth.login({ username, password })

const { isError, message, result } = await star.campaigns.createCampaign({
    /* ...other fields per the request body */
  });
if (isError) throw new Error(message);
console.log(result);
```
