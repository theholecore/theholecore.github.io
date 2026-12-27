<script setup>
import TunnelResults from '../../.vitepress/theme/components/TunnelResults.vue'
</script>

# Performance and recovery

**TheHole Tunnel 0.5.0 and BackPack 2.2.0 on one Linux host.** No traffic crossed the Iran–abroad route. Keep an existing BackPack deployment available during a pilot, especially for WSS or fast failover.

<TunnelResults />

## What changed with the link

- **WSS** reached 1,973 Mbit/s for TheHole and 1,407 Mbit/s for BackPack on loopback. With delay and packet loss the medians fell to 7.47 and 94.95 Mbit/s respectively. A second run with all modes sharing the host showed the same ordering at 6.85 and 63.15 Mbit/s.
- **QUIC** used less CPU time per GiB with TheHole in both profiles. Simulated throughput ranges overlapped. A second run recorded 10.19 and 9.54 Mbit/s. TheHole peak RSS on that repeat rose to 94.50 MiB, narrowing the memory gap with BackPack at 108.85 MiB.
- **Recovery** after a forced dialer restart was the largest QUIC gap. TheHole missed the 25-second probe deadline in both profiles. Three additional attempts with a longer deadline reached the application in about 28 seconds. BackPack took 0.31 seconds on the simulated link. Existing streams were not resumed by this test.

## Simulated link

Two processes per tunnel, 40 ms of delay per direction, 0.1% configured loss and MTU 1500 between peers. These numbers include connection setup. The applications used TCP through each tunnel.

| Transport | Mbit/s | Peak RSS (MiB) | CPU (s/GiB) | Recovery (s) |
| --- | ---: | ---: | ---: | ---: |
| TheHole QUIC | 11.54 | 51.11 | 61.44 | 28.38 |
| BackPack QUIC | 9.13 | 87.80 | 188.27 | 0.31 |
| TheHole WSS | 7.47 | 30.21 | 29.44 | 3.64 |
| BackPack WSS | 94.95 | 94.96 | 10.56 | 3.83 |
| TheHole H2 | 6.75 | 27.55 | 25.81 | 3.65 |
| TheHole H2 lean | 6.94 | 25.25 | 13.55 | 3.64 |
| BackPack TCP | 122.83 | 75.36 | 7.47 | 3.63 |
| BackPack TCPMUX | 38.84 | 86.90 | 14.51 | 3.62 |

## Local loopback

No delay or loss was added in this profile. The Python load generator and the two engines share the same CPU. The figures describe this workload and hardware.

| Transport | Mbit/s | Peak RSS (MiB) | CPU (s/GiB) | Recovery (s) |
| --- | ---: | ---: | ---: | ---: |
| TheHole QUIC | 1319.33 | 35.10 | 12.61 | 28.13 |
| BackPack QUIC | 1436.70 | 105.74 | 21.49 | 0.11 |
| TheHole WSS | 1972.88 | 27.70 | 9.02 | 3.08 |
| BackPack WSS | 1407.26 | 99.60 | 6.19 | 3.08 |
| TheHole H2 | 2167.91 | 23.09 | 6.53 | 3.08 |
| TheHole H2 lean | 2304.21 | 25.14 | 5.58 | 3.08 |
| BackPack TCP | 1374.98 | 84.32 | 3.63 | 3.08 |
| BackPack TCPMUX | 1264.53 | 76.34 | 7.74 | 3.08 |

## Measurement details

- The workload used eight concurrent sockets with a 1 MiB window per socket. Every echoed block was compared byte for byte. Rates count payload sent once. Five 128 MiB rounds ran locally and three 32 MiB rounds ran with network impairment. The tables show medians.
- Peak resident memory is the sampled sum for the two tunnel processes during bulk transfer. CPU is their combined user and kernel CPU time per GiB of payload, averaged across rounds. The echo service and generator are excluded from those counters.
- Recovery is the median of three restarts, measured from relaunch to a verified new response. The 700 ms pause before relaunch is excluded. QUIC values for TheHole come from the separate extended test. In the simulated WSS test, recovery varied from 1.54 to 7.69 seconds for TheHole.
- In a separate five-minute test all eight modes ran concurrently. Eight long-lived connections per mode completed **44,120** verified 8 KiB exchanges in total with zero observed timeouts or failed exchanges. This is short-term evidence only.

Traffic shaping used a fixed seed, but actual packet counts and drops differed. Additional background trials shared the machine during some rounds. The engines use different defaults, stream pooling and security settings. TCP, TCPMUX and H2 are reference points for different transports. Do a side-by-side trial on spare ports at quiet and peak times before switching production traffic.

[Raw data and binary hashes](https://github.com/theholecore/thehole-tunnel/blob/main/benchmarks/v0.5.0.json) · [Test method](https://github.com/theholecore/thehole-tunnel/blob/main/BENCHMARKS.md) · [BackPack compatibility](./backpack)
