# Changelog

## Unreleased

### Changed (security)

- Sessions are kept in memory by default in every environment (browsers included). Browser apps that relied on the old default, which persisted the session to `localStorage`, must now pass `persistSession: true`.
- With `persistSession: true` the refresh token is never written to `localStorage`, only the JWT and avatar details. A refresh token stored by an older version is scrubbed from storage when the client loads; it stays in memory for that client instance.
- `baseUrl` must use `https:`. Plain `http:` is accepted only for loopback hosts (`localhost`, `*.localhost`, `127.0.0.0/8`, `[::1]`). Any other base URL makes the constructor and `setBaseUrl()` throw, so bearer tokens are never sent over clear-text connections.
- Docs: `auth.logout()` clears the local session only, because STAR has no revoke route. Revoke the session on the server with the WEB 4 SDK's `auth.logout()`.
