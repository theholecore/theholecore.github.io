<script setup lang="ts">
import { computed, ref } from "vue";
import { useData } from "vitepress";
import results from "./tunnel-results.json";

import field from "./tunnel-field.json";

const props = defineProps<{ archive?: boolean }>();
const { lang } = useData();
const fa = computed(() => lang.value.startsWith("fa"));
const metrics = computed(() => ([
  { id: "speed", name: fa.value ? "سرعت" : "Throughput", unit: "Mbit/s" },
  { id: "rss", name: fa.value ? "حافظه" : "Peak RSS", unit: "MiB" },
  { id: "cpu", name: fa.value ? "زمان پردازنده" : "CPU time", unit: "s/GiB" },
  { id: "recovery", name: fa.value ? "بازیابی" : "Recovery", unit: "s" },
] as const).filter(m => props.archive || m.id !== "recovery"));
const metric = ref(0);
const selected = computed(() => metrics.value[metric.value]);
const impaired = ref(true);
const rows = computed(() => {
  const sources = props.archive
    ? results.filter(row => row.profile === (impaired.value ? "loss" : "clean"))
    : field;
  const id = selected.value.id;
  return sources.map(row => ({
    mode: row.mode,
    value: id === "recovery" ? ("recovery" in row ? Number(row.recovery) : NaN) : row[id],
  }));
});
const max = computed(() => Math.max(...rows.value.map(row => row.value)));
</script>

<template>
  <div class="comparison">
    <div v-if="archive" class="options">
      <button type="button" :aria-pressed="impaired" @click="impaired = true">{{ fa ? "شبکهٔ شبیه‌سازی‌شده" : "Simulated link" }}</button>
      <button type="button" :aria-pressed="!impaired" @click="impaired = false">{{ fa ? "شبکهٔ محلی" : "Local loopback" }}</button>
    </div>
    <div class="options">
      <button v-for="(item, i) of metrics" :key="item.id" type="button" :aria-pressed="i === metric" @click="metric = i">
        {{ item.name }}
      </button>
    </div>
    <div class="chart" aria-live="polite">
      <div class="hint">
        <span>{{ selected.name }} <bdi dir="ltr">({{ selected.unit }})</bdi></span>
        <span v-if="metric === 0">{{ fa ? "بیشتر بهتر است" : "Higher is better" }}</span>
        <span v-else>{{ fa ? "کمتر بهتر است" : "Lower is better" }}</span>
      </div>
      <div v-for="row in rows" :key="row.mode" class="entry" dir="ltr">
        <span>{{ row.mode }}</span>
        <div class="track" aria-hidden="true">
          <div :class="{ other: row.mode.startsWith('BackPack') }" :style="{ width: (100 * row.value / max) + '%' }" />
        </div>
        <strong>{{ row.value.toFixed(2) }}</strong>
      </div>
    </div>
  </div>
</template>

<style scoped>
.comparison { margin-block: 1.5rem; border: 1px solid var(--vp-c-divider); padding: clamp(12px, 3vw, 22px); border-radius: 12px; background: var(--vp-c-bg-soft); }
.options { display: flex; gap: .45rem; flex-wrap: wrap; margin-block-end: .75rem; }
.options button { font-weight: 500; font-size: .86rem; padding: 4px 11px; border: 1px solid var(--vp-c-divider); border-radius: 6px; }
.options button[aria-pressed="true"] { border-color: #398bbc; background: #19384b; color: #bce6ff; }
.options button:focus-visible { outline: 2px solid #75caff; outline-offset: 2px; }
.hint { color: var(--vp-c-text-2); display: flex; justify-content: space-between; gap: .4rem; flex-wrap: wrap; margin: 20px 0 12px; font-size: .85rem; }
.entry { display: grid; align-items: center; grid-template-columns: 11rem 1fr 4.5rem; gap: .75rem; font-size: 14px; margin-block: .4rem; }
.entry strong { font-variant-numeric: tabular-nums; text-align: right; }
.track { background: #3a4046; height: .6rem; border-radius: .2rem; }
.track > div { background: #58bbec; height: 100%; min-width: 1px; border-radius: inherit; }
.track .other { background: #edb366; }
@media (max-width: 600px) {
  .entry { grid-template-columns: 1fr auto; gap: .25rem; }
  .track { grid-area: 2 / 1 / 3 / 3; }
}
</style>
