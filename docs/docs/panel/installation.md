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
| `DIDVAN_SUB_PATH_PREFIX` / `DIDVAN_SUB_DOMAIN` | Custom subscription URL prefix (default `/sub`) and link hostname override | Optional branding/stealth |
| `DIDVAN_CONFIG_LOAD_CAPACITY` | Default per-node connection capacity (`10..1000000`, default `1000`) for `{LOAD}` | Used when panel `node_load_capacity` is `0` |
| `DIDVAN_TRUSTED_PROXIES` / `DIDVAN_CORS_ALLOWED_ORIGINS` | Trusted reverse-proxy IPs for `X-Forwarded-For` and allowed CORS origins | Useful for reverse proxies & Mini Apps |
| `DIDVAN_METRICS_TOKEN` / `DIDVAN_DISABLE_METRICS` / `DIDVAN_DISABLE_OPENAPI` | Guard `/metrics` with a bearer token or disable `/metrics` and `/api/v1/openapi.json` | Optional production hardening |
| `DIDVAN_OUTBOUND_PROXY_URL` / `DIDVAN_TELEGRAM_API_BASE` | Global HTTP/SOCKS5 proxy fallback and custom Telegram Bot API mirror | Useful in filtered networks |
| `DIDVAN_LOG_LEVEL` / `DIDVAN_LOG_FORMAT` | Tracing level filter and output format (`pretty` / `compact` / `json`) | Default `pretty` |
| `DIDVAN_SESSION_TTL_HOURS` / `DIDVAN_TEMP_KEY_TTL_SECS` | Admin session cookie TTL (`1..720h`) and single-use temp setup key TTL (`60..3600s`) | Defaults `24` and `300` |
| `DIDVAN_BACKUP_SPLIT_MB` / `DIDVAN_MAX_BODY_MB` | Telegram backup split chunk size (`1..49` MiB) and max HTTP body (`1..128` MiB) | Defaults `48` and `16` |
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
| `DIDVAN_AGENT_HTTP_TIMEOUT_SECS` / `DIDVAN_AGENT_RETRY_DELAY_SECS` | Controller request timeout (`2..60s`) and failover retry delay (`0..30s`) |
| `DIDVAN_AGENT_PROXY_URL` | Optional HTTP/SOCKS5 proxy URL for edge-to-controller traffic |
| `DIDVAN_AGENT_DISABLE_COMMANDS` | Set `true` to disable controller-queued remote commands on this node |

Full 30+ variable reference: [docs/configuration-env.md](https://github.com/theholecore/gozar/blob/codex/didvan-fleet/docs/configuration-env.md) and `packaging/iran-sanction/` for mirror/proxy deployment bundles.

## Management CLIs (`didvan` & `didvan-node`)

- `didvan` — interactive controller TUI (`status`, `start`, `stop`, `restart`, `logs`, `reset-pass`, `update`, `uninstall`).
- `didvan-node` — interactive edge node CLI (`status`, `logs`, `restart`, `update`, `doctor`).

## Verify Running Version

Check the active version from the panel under **System → Runtime & Versions**, or via HTTP:

```bash
curl -s https://YOUR_PANEL_DOMAIN/api/v1/openapi.json | jq -r '.info.version'
```
