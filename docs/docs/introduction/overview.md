# Overview

**theholecore** maintains two paired open-source Rust projects under **AGPL-3.0**:

| Project | Repository | Role | Latest Release |
| :--- | :--- | :--- | :--- |
| **Gozar** (`گذر`) | [theholecore/gozar](https://github.com/theholecore/gozar) | Control plane, fleet manager, subscription engine, embedded web UI | `v0.5.1` |
| **thehole** | [theholecore/thehole](https://github.com/theholecore/thehole) | Zero-allocation universal proxy core, REALITY worker, SQLite ledger | `v0.2.0` |

## Architecture

```text
Clients / Public Portal
  ├── HTTPS /sub & /portal ──▶ Gozar Control Plane (SQLite WAL + AES-256-GCM Vault)
  └── REALITY / XHTTP / Hy2 / WSS ──▶ Edge Nodes (thehole + gozar-agent)
                                         └── THEHOLE_LEDGER (Crash-Safe SQLite)
Optional: Cloudflare Worker (WSS) ──▶ Authenticated Origin TLS ──▶ Edge Node
```

## Design Boundaries

- **Clean Control Plane:** Gozar handles access control, quotas, routing, hosts, and fleet orchestration. Sales, payment processing, balances, and shop bots belong in a separate external service integrating via the scoped `provisioning` API.
- **Fail-Closed Managed Leases:** When `THEHOLE_LEDGER` is enabled, remote edge nodes only serve traffic under active, non-expired authorization leases issued by the single controller writer.
- **Strict Rust Safety:** Both workspaces enforce Rust Edition 2024 with `deny(unsafe_code)` (except narrowly audited OS/FFI boundaries in `thehole`), `deny(unwrap_used)`, `deny(expect_used)`, and `deny(panic)`.

## Paired Release Compatibility

| Gozar | Branch | Compatible `thehole` | Notes |
| :--- | :--- | :--- | :--- |
| `v0.5.1` | `codex/didvan-fleet` | `v0.2.0` | Unified 2-pass variable engine, live node load `{LOAD}` & sorting, Happ/Hiddify/v2RayTun inline headers, 30+ runtime env vars, HMAC webhooks, analytics, RBAC/metered keys, `didvan`/`didvan-node` CLIs, Telegram Mini App, `didvan-bot`, and Python SDK. |
| `v0.5.0` | `codex/didvan-fleet` | `v0.2.0` | Full PasarGuard control-plane parity (G1–G8): analytics, online IPs, HMAC webhooks/outbox, UA rules, Outline/WireGuard, HWID policy, RolePolicy, metered API keys, remote node commands, Telegram Mini App & Python SDK. |
| `v0.3.0` | `master` | `v0.2.0` | Node-scoped Ledger Routing & Outbounds, hosts Mux/Fragment, multi-format preview, and optional Cloudflare Worker WSS support. |
| `v0.2.0` | `master` | `v0.2.0` | Baseline paired release with `thehole-reality` worker and managed SQLite ledger. |
