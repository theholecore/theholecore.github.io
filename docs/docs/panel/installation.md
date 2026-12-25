# Installation & Environment

Gozar runs as a single self-contained binary (`gozar`, built from `didvan-server`) with the React 19 UI embedded inside it via `rust-embed`. Edge servers run `gozar-agent` (`didvan-agent`) alongside `thehole` (`zurvan`).

## Controller Environment Variables

| Variable | Purpose | Requirement |
| :--- | :--- | :--- |
| `DIDVAN_LISTEN` | Bind host and port (default `0.0.0.0:8443`) | Set `127.0.0.1:8443` behind a reverse proxy |
| `DIDVAN_DATABASE_URL` | SQLite WAL path (e.g. `sqlite:///data/didvan.db`) | Persistent volume required |
| `DIDVAN_MASTER_KEY` | Passphrase deriving the AES-256-GCM secret vault key | Required, ≥ 32 random bytes in managed mode |
| `DIDVAN_ZURVAN_TOKEN` | Bearer token for core management REST API | Required, ≥ 32 random bytes in managed mode |
| `DIDVAN_ZURVAN_BIN` | Absolute path to `thehole` (`zurvan`) executable | Required for local child supervision |
| `DIDVAN_ZURVAN_API` | Core REST base URL (e.g. `http://127.0.0.1:9090`) | Loopback or private Docker network |
| `DIDVAN_ZURVAN_CONFIG` | Path to generated core TOML configuration | Persistent, private permissions |
| `DIDVAN_PANEL_PATH` | Optional custom URL prefix for the panel UI | Default `/` |
| `DIDVAN_SECURE_COOKIES` | Mark session cookies `Secure` | Set `true` behind HTTPS |
| `DIDVAN_IP_ALLOWLIST` | Comma-separated allowed client IP addresses | Optional hardening |
| `DIDVAN_INIT_USERNAME` / `DIDVAN_INIT_PASSWORD` | First-boot Super Admin bootstrap credentials | Remove after initial setup |
| `THEHOLE_LEDGER` | Absolute path to persistent SQLite enforcement ledger | Required for crash-safe managed quotas |

## Edge Agent Environment Variables

| Variable | Purpose |
| :--- | :--- |
| `DIDVAN_CONTROLLER_URL` | HTTPS URL(s) of the Gozar controller (comma-separated, up to 8) |
| `DIDVAN_NODE_NAME` | Unique identifier matching the registered edge node |
| `DIDVAN_API_KEY` | Scoped `read_only` API key named `edge:<node_uuid>` |
| `DIDVAN_ZURVAN_CONFIG` | Local path to the edge core's TOML configuration |
| `DIDVAN_ZURVAN_API_URL` | Local loopback REST API URL of the edge core |
| `DIDVAN_ZURVAN_TOKEN` | Edge core's own unique `api.secret` (never share controller secret) |
| `DIDVAN_HEARTBEAT_SECS` | Heartbeat interval in seconds (default `15`) |

## Verify Running Version

Check the active version from the panel under **System → Runtime & Versions**, or via HTTP:

```bash
curl -s https://YOUR_PANEL_DOMAIN/api/v1/openapi.json | jq -r '.info.version'
```
