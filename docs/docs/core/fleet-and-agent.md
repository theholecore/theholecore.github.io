# Fleet & Edge Agent

Remote edge servers run `thehole` (`zurvan`) paired with `gozar-agent` (`didvan-agent`). The controller remains the single writer for policies and leases.

## Registration Workflow

1. Start `thehole` on the edge node with a loopback REST listener, `api.require_ledger = true`, a unique 32-byte `api.secret`, and a persistent `THEHOLE_LEDGER` path.
2. In Gozar **Fleet Nodes**, create the node and bind enabled inbounds (`PUT /api/v1/nodes/{uuid}/inbounds`).
3. Configure optional **source-IP/CIDR pinning** (`allowed_ips_json`) to reject heartbeats or syncs from unexpected IPs (`agent.ip_rejected` audit event).
4. Issue or rotate a `read_only` API key named `edge:<node_uuid>` directly inside the node card.
5. Configure and start `gozar-agent` with `DIDVAN_CONTROLLER_URL`, `DIDVAN_NODE_NAME`, `DIDVAN_API_KEY`, `DIDVAN_ZURVAN_CONFIG`, `DIDVAN_ZURVAN_API_URL`, and the edge's own `DIDVAN_ZURVAN_TOKEN`.

## Lease & Policy Chain Guarantees

- Default heartbeat interval is `15s` with a `60s` policy lifetime.
- Expired policies fail closed and deny traffic even if the agent process stops.
- Migration `0012` tracks monotonic policy succession per node; replayed or divergent policy snapshots fail closed to protect quota integrity.
- Keep system clocks synchronized (NTP) on both controller and every edge node.
