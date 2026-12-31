# Users & Quotas

Gozar tracks user access, traffic limits, expiration, reset strategies, operator notes, HWID device bindings, and hourly traffic history from a single **Ledger** view.

## Account Lifecycle States

| Status | Behavior |
| :--- | :--- |
| `active` | Eligible to receive leases and connect on assigned inbounds/nodes |
| `on_hold` | Countdown begins on first activation using `on_hold_duration_secs` |
| `limited` | Automatically set when traffic usage reaches `traffic_limit_bytes` |
| `expired` | Automatically set when `expire_at` passes |
| `disabled` | Manually suspended by operator |

## Operator Features (`v0.5.1`)

- **Notes:** Attach searchable notes to each account (CRUD, search filter, preserved in configuration backups/restores).
- **4-Tab Details Modal:**
  - **Subscription & QR:** Copyable URL, format tabs, and instant QR rendering.
  - **Devices (HWID):** Registered client hardware IDs tracked via `x-hwid` headers with 1-click device reset.
  - **Fetch History:** Recent subscription fetches with timestamp, client User-Agent, and rendered format.
  - **Traffic Chart:** Interactive `24h` / `7d` / `30d` consumption chart backed by `user_traffic_history` (configurable retention & rollup policies via `/api/v1/system/cleanup-settings`).
- **Live Online IPs & Analytics:** View live per-node online IPs for any user (`GET /api/v1/users/{id}/online-ips`), fleet-wide user count trends, node resource time-series, and per-admin lifetime usage counters with safe reset.
- **Resets, Bulk Operations & Expired Cleanup:** Supports `no_reset`, `day`, `week`, `month`, `year`, and rolling reset schedules, bulk template operations, and automated cleanup of long-expired users (`POST /api/v1/users/cleanup-expired`).
- **Simultaneous Filters & Export:** Combine status tabs, owner filter, node filter, expiring-soon (`≤ 3d`), high-usage (`≥ 85%`), and text search (`username`, `email`, `note`). Export filtered rows to formula-safe CSV or JSON.

## Quota Accounting Note

::: info Static Node Split (Current Behavior)
In managed multi-node mode, per-user byte quotas are currently statically split across assigned nodes (`RELEASE.md`). Dynamic water-filling quota rebalancing is planned in [Wave 2 of the Roadmap](/docs/operations/roadmap).
:::
