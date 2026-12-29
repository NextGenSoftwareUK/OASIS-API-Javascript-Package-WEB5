# Portals — `star.portals`

Source controller: [`PortalsController.cs`](https://github.com/NextGenSoftwareUK/OASIS/blob/main/STAR%20ODK/NextGenSoftware.OASIS.STAR.WebAPI/Controllers/PortalsController.cs)
Route prefix: `api/portals`
15 operation(s).

All methods are generated 1:1 from the controller's real `[Http*]` routes (see
[Conventions](../README.md#calling-any-endpoint)). They take a single args
object: any key matching a `{token}` in the route is substituted into the
URL; everything else becomes the query string (GET/DELETE) or JSON body
(POST/PUT).

## Methods

| Method | HTTP | Route | Route params | Query params | Body |
| --- | --- | --- | --- | --- | --- |
| `arena` | POST | `api/pets/arena` | – | – | remaining args |
| `care` | POST | `api/pets/care` | – | – | remaining args |
| `crossTime` | POST | `api/portals/cross-time` | – | – | remaining args |
| `getAllPortals` | GET | `api/portals` | – | – | – |
| `getPortal` | GET | `api/portals/{portalId}` | `portalId` | – | – |
| `incubate` | POST | `api/eggs/incubate/{eggId:guid}` | `eggId` | – | remaining args |
| `journey` | POST | `api/portals/journey` | – | – | remaining args |
| `lightZones` | POST | `api/portals/light-zones` | – | – | `sites` |
| `lockPortal` | POST | `api/portals/{portalId}/lock` | `portalId` | – | remaining args |
| `readPlanetLight` | GET | `api/portals/planet-light` | – | – | – |
| `registerPortal` | POST | `api/portals` | – | – | remaining args |
| `rescueCatalogueV1` | GET | `api/portals/catalogue/v1` | – | – | – |
| `restoreLight` | POST | `api/portals/light-mission` | – | – | remaining args |
| `speciesV1` | GET | `api/pets/species/v1` | – | – | – |
| `unlockPortal` | POST | `api/portals/{portalId}/unlock` | `portalId` | – | remaining args |

## Example

```js
const star = new STARClient({ baseUrl: '...' });
star.setToken(jwtToken); // or: await star.auth.login({ username, password })

const { isError, message, result } = await star.portals.arena({
    /* ...other fields per the request body */
  });
if (isError) throw new Error(message);
console.log(result);
```
