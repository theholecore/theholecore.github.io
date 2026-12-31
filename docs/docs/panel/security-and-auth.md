# Security & Authentication

![Gozar Login Screen](/screenshot-login.png)

## Operator Authentication

- **Password Hashing:** Argon2id with per-user salts and rate-limited login attempts.
- **Passkeys & 2FA:** Native WebAuthn/Passkey registration and sign-in plus TOTP authenticator enrollment with encrypted recovery codes.
- **CSRF & Cookies:** Every mutating session request validates CSRF tokens; set `DIDVAN_SECURE_COOKIES=true` over HTTPS.
- **HTTP Security Headers:** Strict CSP (`worker-src 'self' blob:`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, and restrictive `Permissions-Policy`.

## Role-Based Access Control, Metered API Keys & Telegram Auth (`v0.5.1`)

| Role / Scope | Capabilities |
| :--- | :--- |
| `super_admin` | Full control over nodes, workers, traffic rates, admins, roles, backups, webhooks, and security settings |
| `reseller` + `RolePolicy` | Granular custom role presets (`GET/PUT /api/v1/roles`) governing user quotas, HWID caps, templates, and feature access |
| `provisioning` / metered API keys | Scoped `dv_live_*` keys supporting request-count caps (`request_limit`), expiry, 1-click rotation, and inherited or custom permissions |
| `edge:<node_uuid>` (`read_only`) | Binds an API key exclusively to agent sync, heartbeat, remote command results, and ledger snapshot routes for one specific edge node |

- **Telegram Mini App HMAC Auth:** Bind admin accounts to Telegram IDs (`PUT /api/v1/admins/{id}/telegram`) and sign in via verified Telegram WebApp `initData` (`POST /api/v1/auth/telegram-miniapp`).
- **Single-Use Temporary Setup Keys:** Mint time-bounded keys (`POST /api/v1/auth/temp-key`, `DIDVAN_TEMP_KEY_TTL_SECS`) for secure onboarding or emergency resets.
- **Reverse-Proxy & Metrics Hardening:** Configure `DIDVAN_TRUSTED_PROXIES`, `DIDVAN_CORS_ALLOWED_ORIGINS`, `DIDVAN_METRICS_TOKEN`, `DIDVAN_DISABLE_METRICS`, and `DIDVAN_DISABLE_OPENAPI`.

## Fleet & Edge Security

- **Node IP/CIDR Pinning:** Restrict each edge node's `agent/sync`, `heartbeat`, and `snapshot` endpoints to approved source CIDRs (`allowed_ips_json`). Rejected calls emit `agent.ip_rejected` audit records.
- **1-Click Key Rotation:** Rotate `edge:<node_uuid>` keys directly inside the node card without affecting other nodes.
- **Encrypted Vault:** Private keys, Cloudflare tokens, and notification channel secrets are encrypted at rest with AES-256-GCM.

Follow the [Gozar security policy](https://github.com/theholecore/gozar/security/policy) to report vulnerabilities privately.
