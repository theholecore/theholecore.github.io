# Security & Authentication

![Gozar Login Screen](/screenshot-login.png)

## Operator Authentication

- **Password Hashing:** Argon2id with per-user salts and rate-limited login attempts.
- **Passkeys & 2FA:** Native WebAuthn/Passkey registration and sign-in plus TOTP authenticator enrollment with encrypted recovery codes.
- **CSRF & Cookies:** Every mutating session request validates CSRF tokens; set `DIDVAN_SECURE_COOKIES=true` over HTTPS.
- **HTTP Security Headers:** Strict CSP (`worker-src 'self' blob:`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, and restrictive `Permissions-Policy`.

## Role-Based Access Control & Scoped API Keys

| Role / Scope | Capabilities |
| :--- | :--- |
| `super_admin` | Full control over nodes, workers, traffic rates, admins, backups, and security settings |
| `reseller` | Manage only owned users and inspect permitted hosts/inbounds |
| `provisioning` API key | Scoped headless user creation, lookup, expiry updates, and inbound listing (cannot start browser sessions) |
| `edge:<node_uuid>` (`read_only`) | Binds an API key exclusively to agent sync, heartbeat, and ledger snapshot routes for one specific edge node |

## Fleet & Edge Security

- **Node IP/CIDR Pinning:** Restrict each edge node's `agent/sync`, `heartbeat`, and `snapshot` endpoints to approved source CIDRs (`allowed_ips_json`). Rejected calls emit `agent.ip_rejected` audit records.
- **1-Click Key Rotation:** Rotate `edge:<node_uuid>` keys directly inside the node card without affecting other nodes.
- **Encrypted Vault:** Private keys, Cloudflare tokens, and notification channel secrets are encrypted at rest with AES-256-GCM.

Report security vulnerabilities privately via [GitHub Security Advisories](https://github.com/theholecore/gozar/security/advisories/new).
