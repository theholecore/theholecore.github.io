# BackPack links and migration

Choose based on which engine runs on the other server. TheHole Tunnel v0.7.0 can read BackPack v1 and v2 **setup** links. Connectivity test links are unsupported.

| Goal | Command | Engine after setup |
| --- | --- | --- |
| Review the settings | `sudo tht addtunnel --inspect` | No changes |
| Keep a BackPack peer | `sudo tht addtunnel` with `backpack://` | BackPack on both hosts |
| Move the ports to TheHole | `sudo tht addtunnel --migrate` | TheHole on both hosts after pairing |

## Keep the existing peer

Run the following on the second host if you need the BackPack engine. The installer checks the official Linux x86_64 BackPack 2.2.0 archive against a pinned SHA256 if installation is needed. It leaves an existing installation in place.

```bash
curl -fsSL https://raw.githubusercontent.com/theholecore/thehole-tunnel/main/install.sh | sudo bash -s -- --with-backpack addtunnel
```

Paste the private link from the trusted peer and review it. On confirmation, `tht` calls `backpack addtunnel`. BackPack owns the service, including its configuration and lifecycle. Gozar enrollment via `tht` applies to native TheHole pairs.

::: warning Secret handling
A BackPack link includes credentials. The hidden prompt keeps it out of shell history, but the BackPack subprocess briefly receives it as a command argument. Use a trusted host and keep links out of logs, tickets and screenshots.
:::

## Switch both hosts

1. Check the original link with `sudo tht addtunnel --inspect`. Inventory ports, protocol, direction and target address. Preserve the existing configuration privately.
2. To use the panel, [enroll both nodes](./gozar) first. On the new listener (ingress for reverse, exit for direct) run `sudo tht addtunnel --migrate` and paste the BackPack link. Use `--endpoint IP:PORT` for a different link endpoint. Service ports must also be free.
3. On the other host run `sudo tht addtunnel` and paste the **new** `thehole://` link. Verify the destination with real requests for every mapped port.
4. For a parallel pilot, create a separate pair on unused service and link ports using [the quick start](./quick-start). If a cutover fails, stop the new pair, restore the previous service and verify the original route before retrying.

Migration covers up to 32 individual TCP and UDP mappings to local targets. TCP and UDP count separately. The new link defaults to `auto`. Layer 3 interfaces, original keys and BackPack-specific transports are outside this conversion.

## Import a batch in Gozar

For a single TCP-only migration, the listener can run `sudo tht addtunnel --migrate --transport tcpmux --pool 2`. Keep Auto for UDP.

In [compatible Gozar builds](./gozar), select ingress and exit, then paste up to 32 v1 or v2 setup links into the batch import dialog. Check the browser preview for direction, listener address and mappings. BackPack tokens and keys stay in the browser. Destinations must be local. An invalid entry blocks the whole batch.

All drafts start disabled. Check for port conflicts with services outside Gozar, then try one pair on spare ports before enabling the rest.

## What was tested

A v2 setup link passed from `tht` to BackPack 2.2.0 connected a real BackPack client and server on a local test network. Both migration directions also carried TCP and UDP after fresh native pairing. This does not establish wire compatibility or performance between countries. See [measurements and limitations](./benchmarks), the [BackPack setup link guide](https://github.com/AminMGMT/BackPack/blob/v2.2.0/docs/setup-links.md) and [upstream release](https://github.com/AminMGMT/BackPack/releases/tag/v2.2.0).
