# REST & Provisioning API

Gozar exposes a versioned JSON REST API under `/api/v1` (with an OpenAPI summary at `GET /api/v1/openapi.json`).

## Key Endpoint Groups

| Group | Example Endpoints |
| :--- | :--- |
| Auth & Passkeys | `GET /auth/status`, `POST /auth/login`, `POST /auth/2fa/enroll`, `POST /auth/passkeys/register/start` |
| Core Control | `GET /zurvan/status`, `POST /zurvan/reload`, `POST /zurvan/keygen/structured`, `POST /zurvan/reality-check` |
| Network & Ledger | `GET/POST /inbounds`, `GET/POST/PUT /outbounds`, `GET/POST/PUT /routing-rules`, `GET/PUT /dns`, `POST /diagnostics/route-trace` |
| Users & Traffic | `GET/POST /users`, `PUT /users/{id}`, `GET /users/{id}/traffic`, `POST /users/bulk`, `GET /traffic/rollups` |
| Hosts & Subscriptions | `GET/PUT /hosts`, `GET /hosts/preview/{user_id}`, `GET/PUT /subscriptions/settings`, `GET /sub/{token}` |
| Fleet & Agent | `GET/POST /nodes`, `PUT /nodes/{id}/inbounds`, `POST /nodes/{id}/agent-key/rotate`, `POST /agent/heartbeat`, `POST /agent/traffic/snapshot`, `GET /agent/sync` |
| Workers & System | `GET/POST /workers`, `GET/POST /system/backups`, `POST /system/tls/issue`, `GET /system/version` |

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
