# Split-IP & Cloudflare Worker Ingress

## XHTTP Split-IP (`xhttp-pair`)

XHTTP Split-IP separates client upload and download traffic across two distinct IP addresses or servers using `stream-up` or `packet-up`:

- **Upload Core:** Owns the VLESS session, destination socket, and `THEHOLE_LEDGER` quota accounting.
- **Download Core:** Accepts client `GET` streams and connects back to the upload listener over an authenticated HTTP/2 link protected by verified TLS or REALITY. Needs no VLESS user roster.
- **Compatibility:** Served via the `xray` JSON subscription format (`downloadSettings`) and supported VLESS URIs.

See [docs/split-ip.md](https://github.com/theholecore/gozar/blob/production/docs/split-ip.md) for full configuration steps.

## Optional Cloudflare Worker over WSS

Gozar includes a minimal 30-line relay (`worker/ingress.mjs`) that forwards WebSocket upgrades on one fixed hostname and single path segment to a separate HTTPS origin carrying `X-Gozar-Worker`.

### Key Boundaries

- Terminates TLS at Cloudflare edge and opens a second verified TLS hop to the origin. Treat Cloudflare as a trusted intermediary for that route.
- Rejects browser `Origin` headers, query strings, `?ed=` early data, subprotocols, redirects, and plain HTTP.
- No Worker KV, Durable Objects, or database required.
- Enable per-host **Mux** and **TLS Fragment** where supported to reduce daily WebSocket upgrade counts against Cloudflare plan request limits (100,000 requests/day on Workers Free).
- For high-volume VPS traffic without Worker request caps, direct orange-cloud CDN DNS (WS / gRPC / XHTTP) or Cloudflare Snippets avoid the 100K Workers Free limit.

See [worker/README.md](https://github.com/theholecore/gozar/blob/production/worker/README.md) for exact Wrangler secrets and local origin CA setup.
