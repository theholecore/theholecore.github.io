# Pair two servers

TheHole Tunnel v0.7.0 forwards TCP and UDP services between two Linux x86_64 hosts. In this example a request to `127.0.0.1:8080` on the ingress in Iran reaches a service on `127.0.0.1:9000` on the exit abroad. Check the service on the exit first.

## Install on each host

```bash
curl -fsSL https://raw.githubusercontent.com/theholecore/thehole-tunnel/main/install.sh | sudo bash
```

You can [review the installer](https://github.com/theholecore/thehole-tunnel/blob/main/install.sh) before running it. For offline installation, copy `tht-install.sh` and `SHA256SUMS` from the [same release](https://github.com/theholecore/thehole-tunnel/releases/tag/v0.7.0) into one directory. Verify the installer against a trusted copy of the checksums.

```bash
grep ' tht-install.sh$' SHA256SUMS | sha256sum --check --strict - &&
sudo bash tht-install.sh
```

Use `sudo tht` to reopen the Persian menu. For centralized management [enroll both nodes in Gozar](./gozar) before pairing. Standalone tunnels work without a panel.

## Choose a listener

| Mode | Run create on | Run addtunnel on |
| --- | --- | --- |
| Reverse (default) | Ingress in Iran | Exit abroad |
| Direct (`--direct`) | Exit abroad | Ingress in Iran |

Allow the peer to reach the link port on the listener. Pairing requires TCP, including for QUIC. Keep TCP open for TCP, TCPMUX, H2 and WSS. Allow UDP as well for QUIC and auto. The service port is separate. Its default bind address limits access to the ingress host.

## Create and join

On the ingress, replace the example address with the listener's reachable IP. Leave the terminal open.

```bash
sudo tht create --name iran --endpoint 192.0.2.10:7443 --map 8080:9000
```

On the exit, run the following command and paste the private `thehole://` link at the hidden prompt. Check the address and ports before confirming. The link can be used once and expires in 10 minutes by default.

```bash
sudo tht addtunnel
```

Repeat `--map` to include other ports, for example `--map udp:5000:6000`. Use `--transport h2` on the creator if only TCP is available. To try smaller buffers, add `--lean` separately on each side and [measure the effect](./benchmarks).

## Choose a transport and pool size

Check `tht --version` for 0.7.0 on both hosts. For TCP-only services try this **instead of** the create command above. Join as usual with `sudo tht addtunnel` on the peer.

```bash
sudo tht create --name iran --endpoint 192.0.2.10:7443 --transport tcpmux --pool 2 --map 8080:9000
```

| Transport | Service ports | How to use `--pool` |
| --- | --- | --- |
| `auto`, `quic` | TCP and UDP | Leave at 0. Auto tries QUIC and can fall back to H2. |
| `tcp` | TCP only | Each stream gets its own TLS connection. Set 1–8 to cap warm spares. |
| `tcpmux` | TCP only | Streams share TLS connections. Set 1–8 to cap the connection pool. |
| `h2`, `wss` | TCP and UDP | Keep 0 or 1 for UDP mappings. Values 2–8 require TCP-only mappings. |

A larger pool can reduce throughput on some paths. See the [Iran–Türkiye results](./benchmarks). Before upgrading from 0.5 back up your settings and check [rollback limits in Gozar](./gozar).

## Verify and operate

Run `sudo tht status` on both hosts. Look for an established transport such as `h2` or `quic`. If the service speaks HTTP, run `curl http://127.0.0.1:8080/` on the ingress and compare the response with the exit. A process marked `active` may still be waiting for its peer.

With systemd and `LoadCredential` support, manage a standalone tunnel by its local name. In foreground mode keep both terminals open.

```bash
sudo tht logs iran
sudo tht restart iran
```

If the link stays in `waiting`, check the address, peer firewall rules, server clocks and the original pairing terminal. If a link expired, check for existing entries on both hosts before creating a fresh one. Keep configuration files, backups and setup links private.

Already using BackPack? See [link import and migration](./backpack).
