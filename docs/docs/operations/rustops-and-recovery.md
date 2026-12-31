# RustOps & Disaster Recovery

Both Gozar and `thehole` ship with `rustops.toml`, `Dockerfile`, `docker-compose.yml`, and automated GHCR CI pipelines (`.github/workflows/rustops.yml`).

## Image Publishing Order

1. Push the matching branch of [`theholecore/thehole`](https://github.com/theholecore/thehole) first so `ghcr.io/theholecore/thehole:rustops` and the commit-SHA tag are published.
2. Ensure `theholecore/gozar` Actions has read access to the `thehole` package (or set the GHCR package visibility to **Public**).
3. Push [`theholecore/gozar`](https://github.com/theholecore/gozar) so `ghcr.io/theholecore/gozar:rustops` builds and passes container readiness checks against `/health`.

## Backups & Ledger Safety

- Always back up the controller SQLite database, `DIDVAN_MASTER_KEY`, generated configs, and each node's `THEHOLE_LEDGER` together via clean shutdown or consistent SQLite backup (`VACUUM INTO`).
- **Telegram Split Backups & Proxy:** Scheduled encrypted backups support automated Telegram delivery split into parts (`DIDVAN_BACKUP_SPLIT_MB`, default `48` MiB) with optional HTTP/SOCKS5 proxy (`DIDVAN_OUTBOUND_PROXY_URL`) and custom Telegram API mirrors (`DIDVAN_TELEGRAM_API_BASE`).
- **HMAC Webhooks, Outbox & Reminders:** Structured `HMAC-SHA256` webhooks include a persistent outbox with retry/backoff, Telegram forum topic routing, and automated user traffic/expiry threshold alerts.
- Panel configuration exports intentionally omit managed ledgers, allocations, operation history, and revocations; managed mode refuses partial merges through the restore API.
- **Never delete ledger pin files to reset counters.** If policy history diverges between controller and an edge node, isolate the node and restore a matched pair from a verified backup.

## Paired Verification Suite

From the `gozar` checkout with sibling `../thehole` built:

```bash
unshare --user --map-root-user --net bash -c \
  'ip link set lo up && python3 -u tests/lifecycle.py target/release ../thehole/target/release/zurvan'
```

Supported test flags: `GOZAR_SOAK_SECONDS=7200`, `GOZAR_SOAK_EDGE=1`, `GOZAR_XRAY=/abs/path/to/xray`, `GOZAR_RECOVERY=1`, and `GOZAR_ISOLATION=1`.
