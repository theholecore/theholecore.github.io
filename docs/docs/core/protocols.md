# Protocols & Transports

## Supported Protocol Matrix

| Category | Implementations |
| :--- | :--- |
| **TCP & Anti-DPI** | `VLESS v0` (`xtls-rprx-vision`, `mlkem768x25519plus` 0-RTT), `VMess AEAD`, `Trojan`, `Shadowsocks 2022` (SIP022/023), `AnyTLS`, `ShadowTLS v3`, `NaiveProxy`, `SSH`, `Mieru` |
| **UDP & QUIC** | `Hysteria 1 & 2` (Salamander + port hopping), `TUIC v5` (0-RTT), `WireGuard` / Cloudflare WARP, `MASQUE`, `XUDP` GlobalID relay |
| **Transports** | `XHTTP` (`auto`, `packet-up`, `stream-up`, `stream-one`, Split-IP `xhttp-pair`), `WebSocket` (0-RTT & `worker-ws`), `HTTPUpgrade`, `gRPC`, `mKCP`, `Meek`, `sing-mux` v1 |
| **TLS & Masking** | Post-quantum TLS 1.3 (`X25519MLKEM768`), `ECH`, browser uTLS fingerprints, isolated XTLS **REALITY** worker (`thehole-reality`), `FinalMask` (TCP `fragment`/`merge`/`borrow`/`sudoku` & UDP masks) |
| **Special** | DNS Tunnel suite, Reverse tunnel primitives, `no_response_fallback` with initial-packet replay, `observatory` probing |

## REALITY Worker (`thehole-reality`)

On Linux, `thehole` ships with a required sibling executable `thehole-reality` built with Go `1.27`:

```bash
cd packaging/reality && go test ./... && go vet ./...
bash packaging/reality/build.sh
```

Accepted raw TCP connections are passed over a private Unix socket to the pinned XTLS REALITY implementation with zero extra listening ports.

::: warning Qualification Status
Managed edge mode (`THEHOLE_LEDGER`) currently supports **VLESS** only. The isolated reference test covers VLESS over raw TCP with REALITY and Xray `26.12.22`. See [RustOps & Recovery](/docs/operations/rustops-and-recovery) and `RELEASE.md` for details.
:::
