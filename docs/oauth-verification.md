# OAuth Verification Materials — Wormhole

## Scope Justification

Wormhole requests three Google API scopes, all read-only. Below is the justification for each.

---

### `https://www.googleapis.com/auth/gmail.readonly`

**API calls made**
- `GET /gmail/v1/users/me/drafts` — list draft emails (IDs and snippets)
- `GET /gmail/v1/users/me/drafts/{draftId}` — get a single draft with full content

**Why this scope (not a broader one)**
Wormhole enables AI agents to assist users with draft emails they are composing. The `gmail.readonly` scope provides exactly the access needed: listing and reading drafts. It does not grant access to the user's inbox, sent mail, or any ability to send, modify, or delete emails. We chose `gmail.readonly` over narrower scopes like `gmail.metadata` because agents need draft body content to provide meaningful assistance (e.g., proofreading, summarising, suggesting improvements).

**Data handling**
All draft data is fetched from Google's API in real time and returned directly to the requesting AI agent. Wormhole does not cache, store, or retain any email content. Data never leaves the user's Google account except through the single request-response cycle. The Worker runs on the user's own Cloudflare infrastructure.

---

### `https://www.googleapis.com/auth/calendar.readonly`

**API calls made**
- `GET /calendar/v3/calendars/primary/events` — list upcoming events
- `GET /calendar/v3/calendars/{calendarId}/events/{eventId}` — get event details (summary, time, location, attendees)

**Why this scope (not a broader one)**
Wormhole enables AI agents to help users manage their schedule by listing upcoming events and retrieving event details. The `calendar.readonly` scope provides read-only access to calendar events — no ability to create, modify, or delete events. There is no narrower scope that provides event detail access while remaining read-only.

**Data handling**
Calendar data is fetched on-demand and returned to the agent. Wormhole stores no calendar data. The Worker runs on the user's own Cloudflare infrastructure.

---

### `https://www.googleapis.com/auth/drive.readonly`

**API calls made**
- `GET /drive/v3/files` — list files with metadata (name, type, size, modification time)
- `GET /drive/v3/files/{fileId}` — get file metadata

**Why this scope (not a broader one)**
Wormhole enables AI agents to discover and reference files stored in Google Drive. The `drive.readonly` scope provides read-only access to file metadata. Wormhole does not access file contents or support upload, modification, or deletion. We chose `drive.readonly` over the narrower `drive.metadata.readonly` because we request the `drive.file` restriction — meaning the app only sees files the user has explicitly created or opened with it, which is narrower than `drive.metadata.readonly` (which shows all file metadata). The combination of `drive.readonly` scope with the `drive.file` restriction provides the most privacy-preserving access.

**Data handling**
File metadata is fetched on-demand. Wormhole stores no file data. The Worker runs on the user's own Cloudflare infrastructure.

---

## General Data Practices (Applicable to All Scopes)

- **No persistent storage of user data.** Wormhole stores only OAuth tokens (encrypted at rest in Cloudflare Durable Objects) and server configuration. No email content, calendar details, or file data is stored.
- **Per-user isolation.** Each user's OAuth tokens are stored in a separate Durable Object namespace, accessible only with that user's authenticated session.
- **Read-only by design.** All three scopes are read-only. Wormhole has no code path that writes, modifies, or deletes Google Workspace data.
- **Self-hosted.** Wormhole is open-source software deployed by the user on their own Cloudflare Workers infrastructure. No third-party service receives or processes the user's Google data.
- **Disconnect = delete.** When a user disconnects Google Workspace, all OAuth tokens are immediately and permanently deleted. No residual access remains.
