# REST & Provisioning API

Gozar exposes a versioned JSON REST API under `/api/v1` (with an OpenAPI summary at `GET /api/v1/openapi.json`).

## Key Endpoint Groups

| Group | Example Endpoints |
| :--- | :--- |
| Auth & Passkeys | `GET /auth/status`, `POST /auth/login`, `POST /auth/2fa/enroll`, `POST /auth/passkeys/register/start`, `POST /auth/telegram-miniapp`, `POST /auth/temp-key` |
| Core Control | `GET /zurvan/status`, `POST /zurvan/reload`, `POST /zurvan/keygen/structured`, `POST /zurvan/reality-check` |
| Network & Ledger | `GET/POST /inbounds`, `GET/POST/PUT /outbounds`, `GET/POST/PUT /routing-rules`, `GET/PUT /dns`, `POST /diagnostics/route-trace` |
| Users & Analytics | `GET/POST /users`, `PUT /users/{id}`, `GET /users/{id}/online-ips`, `POST /users/bulk`, `POST /users/cleanup-expired`, `GET /analytics/users-stats`, `GET /analytics/nodes/{id}/resources` |
| Hosts & Subscriptions | `GET/PUT /hosts`, `GET /hosts/preview/{user_id}`, `GET/PUT /subscriptions/settings`, `GET/PUT /subscriptions/advanced-settings`, `GET/PUT /full-client-templates`, `GET/PUT /admins/{id}/sub-branding`, `GET /sub/{token}` |
| Webhooks, RBAC & Keys | `GET/PUT /webhooks/settings`, `GET/POST /webhooks/outbox`, `GET/PUT /roles`, `GET/POST/PUT /system/api-keys`, `GET/PUT /system/cleanup-settings`, `GET/PUT /system/telegram-miniapp` |
| Fleet & Agent | `GET/POST /nodes`, `PUT /nodes/{id}/inbounds`, `POST/GET /nodes/{id}/commands`, `POST /nodes/{id}/agent-key/rotate`, `POST /agent/heartbeat`, `POST /agent/traffic/snapshot`, `GET /agent/sync` |
| Workers & System | `GET/POST /workers`, `GET/POST /system/backups`, `POST /system/tls/issue`, `GET /system/version` |

## Python SDK & Telegram Bot Companion

- **Official Async Python SDK:** `sdk/python/didvan_sdk/` (`DidvanClient` covering users, analytics, webhooks, roles, subscriptions, and backups).
- **Standalone Management Bot:** `companion/didvan-bot/` (Telegram admin management companion built on the REST API).

## Managed Split-IP inbound fields

For [two managed nodes](../core/split-ip-and-workers) in the development build, set `share_address_strategy` to `custom` and `share_host_override` to the upload IP. The fields below refer to decoded JSON strings on the inbound.

| Field | Purpose |
| --- | --- |
| `transport_json.node_pair` | Distinct `upload` and `download` node UUIDs |
| `transport_json.download_settings` | Download IP in `server`, optional `port`, `path`, `host`, `server_name`, `xmux` and `xPaddingBytes` |
| `tls_json.download` | Optional complete download identity. Omit to share the root identity. |

Keep server keys out of transport fields and [public exports](./hosts-and-subscriptions). Allocate the subscription to the upload owner.

## Idempotent Provisioning Pattern

External billing or bot services should authenticate with a dedicated `provisioning` bearer key and pass a stable `operation_id` UUID on `POST /api/v1/users`:

```bash
curl -X POST https://YOUR_PANEL_DOMAIN/api/v1/users \
  -H "Authorization: Bearer YOUR_PROVISIONING_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "customer-001",
    "inbound_ids": ["INBOUND_UUID"],
    "traffic_limit_bytes": 53687091200,
    "reset_strategy": "no_reset",
    "ip_limit": 2,
    "lifetime_seconds": 2592000,
    "operation_id": "11111111-2222-4333-8444-555555555555"
  }'
```

- Retrying with the same `operation_id` and identical payload returns `200` with the same user.
- Reusing an `operation_id` with a changed payload, deleted original, or duplicate username returns `409 Conflict`.
- Reconcile uncertain state with `GET /api/v1/users?username=...`.
