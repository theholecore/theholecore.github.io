<script setup lang="ts">
import { computed, ref } from "vue";

const props = defineProps<{ lang: "en" | "fa" }>();

const isFa = computed(() => props.lang === "fa");

const screens = computed(() => [
  {
    id: "sub-engine",
    label: isFa.value ? "موتور اشتراک و بار زنده" : "Sub Engine & Load",
    src: "/screenshot-sub-engine.png",
    caption: isFa.value
      ? "متغیرهای زنده بار نود ({LOAD}، {NODE_CPU}، {NODE_FLAG})، متغیرهای سفارشی تو‌در‌تو، مرتب‌سازی هوشمند و پیش‌فرض‌های هدر Happ / Hiddify / v2RayTun."
      : "Live node load remarks ({LOAD}, {NODE_CPU}, {NODE_FLAG}), two-pass nested custom variables, load sorting, and Happ / Hiddify / v2RayTun header presets.",
  },
  {
    id: "routing",
    label: isFa.value ? "روتینگ و اوت‌باند" : "Routing & Outbounds",
    src: "/screenshot-routing.png",
    caption: isFa.value
      ? "قوانین اولویت‌بندی‌شده با اسکوپ نود و اینباند، Presetهای یک‌کلیکی و تستر مسیر زنده بدون JSON خام."
      : "Node- and inbound-scoped priority rules, one-click presets, and live route tracing with zero raw JSON.",
  },
  {
    id: "users",
    label: isFa.value ? "کاربران و سهمیه" : "Clients & Quotas",
    src: "/screenshot-users.png",
    caption: isFa.value
      ? "فیلترهای هم‌زمان، یادداشت کاربر، نمودار مصرف ساعتی، مدیریت دستگاه‌های HWID و خروجی امن CSV/JSON."
      : "Multi-filter toolbar, operator notes, hourly traffic history, HWID tracking, and formula-safe CSV/JSON export.",
  },
  {
    id: "portal",
    label: isFa.value ? "پورتال فارسی (RTL)" : "Persian RTL Portal",
    src: "/screenshot-portal-fa.png",
    caption: isFa.value
      ? "صفحه عمومی اشتراک با QR کد، انتخاب فرمت خروجی و ۸ لینک افزودن سریع به کلاینت‌های موبایل و دسکتاپ."
      : "Bilingual public subscription portal with QR codes, format switching, and 8 one-click client deep links.",
  },
  {
    id: "login",
    label: isFa.value ? "ورود و Passkey" : "Passkey Login",
    src: "/screenshot-login.png",
    caption: isFa.value
      ? "احراز هویت سخت‌سازی‌شده با Argon2id، Passkey/WebAuthn، تایید دومرحله‌ای TOTP و حفاظت CSRF."
      : "Hardened operator login backed by Argon2id, Passkey/WebAuthn, TOTP 2FA, and CSRF protection.",
  },
]);

const activeScreen = ref("sub-engine");
const currentScreen = computed(
  () => screens.value.find((s) => s.id === activeScreen.value) ?? screens.value[0],
);

const installTabs = computed(() => [
  {
    id: "release",
    label: isFa.value ? "آرشیو ریلیز (Linux)" : "Release Archive (Linux)",
    code: `sha256sum --strict -c SHA256SUMS\ntar -xzf gozar-v0.5.1-linux-x86_64.tar.gz\nbash gozar-v0.5.1-linux-x86_64/install.sh`,
  },
  {
    id: "tunnel",
    label: "TheHole Tunnel",
    code: "curl -fsSL https://raw.githubusercontent.com/theholecore/thehole-tunnel/main/install.sh | sudo bash",
  },
  {
    id: "docker",
    label: "Docker / RustOps",
    code: `git clone https://github.com/theholecore/gozar.git\ncd gozar && cp .env.example .env\ndocker compose up -d`,
  },
  {
    id: "source",
    label: isFa.value ? "بیلد از سورس" : "Build from Source",
    code: `pnpm --dir web install --frozen-lockfile\npnpm --dir web run build\ncargo build --workspace --locked --release`,
  },
]);

const activeInstall = ref("release");
const currentInstall = computed(
  () => installTabs.value.find((t) => t.id === activeInstall.value) ?? installTabs.value[0],
);

const copied = ref(false);
async function copyInstall() {
  try {
    await navigator.clipboard.writeText(currentInstall.value.code);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 1600);
  } catch {
    copied.value = false;
  }
}
</script>

<template>
  <section class="thc-wrap" :dir="isFa ? 'rtl' : 'ltr'">
    <div class="thc-grid-two">
      <a class="thc-repo-card" href="https://github.com/theholecore/gozar" target="_blank" rel="noreferrer">
        <img src="/gozar-banner.png" alt="Gozar Control Plane" class="thc-banner" />
        <div class="thc-repo-body">
          <div class="thc-repo-head">
            <span class="thc-repo-name">theholecore/gozar</span>
            <span class="thc-badge thc-badge-blue">v0.5.1</span>
          </div>
          <p class="thc-repo-desc">
            {{
              isFa
                ? "پنل مدیریت و کنترل‌پلین ناوگان چندنودی با موتور اشتراک زنده ({LOAD})، هدرهای Happ، وب‌هوک HMAC، آنالیتیکس و رابط وب دوزبانه."
                : "Multi-node fleet control plane with live node-load subscriptions ({LOAD}), Happ headers, HMAC webhooks, analytics, and bilingual UI."
            }}
          </p>
        </div>
      </a>

      <a class="thc-repo-card" href="https://github.com/theholecore/thehole" target="_blank" rel="noreferrer">
        <img src="/thehole-banner.png" alt="thehole Proxy Core" class="thc-banner" />
        <div class="thc-repo-body">
          <div class="thc-repo-head">
            <span class="thc-repo-name">theholecore/thehole</span>
            <span class="thc-badge thc-badge-grey">v0.2.0</span>
          </div>
          <p class="thc-repo-desc">
            {{
              isFa
                ? "هسته پراکسی جامع با Rust، دفتر کل ضدکرش SQLite، ورکر رسمی REALITY و XHTTP Split-IP."
                : "Zero-allocation Rust proxy core featuring THEHOLE_LEDGER, REALITY worker, and XHTTP Split-IP."
            }}
          </p>
        </div>
      </a>
    </div>

    <section class="thc-tunnel" aria-labelledby="tunnel-title">
      <div>
        <div class="thc-tunnel-heading" dir="ltr">
          <h2 id="tunnel-title">TheHole Tunnel</h2>
          <span class="thc-badge thc-badge-blue">v0.7.0</span>
        </div>
        <p>{{ isFa
          ? "دو سرور لینوکسی را با یک لینک یک‌بارمصرف به هم وصل کنید. سرعت روش‌های مختلف را در گذر بسنجید و پورت‌های TCP و UDP را مدیریت کنید."
          : "Pair two Linux hosts with a single-use link. Forward TCP or UDP ports and compare transport performance in Gozar." }}</p>
        <nav class="thc-tunnel-links" :aria-label="isFa ? 'راهنمای تانل' : 'Tunnel guides'">
          <a :href="isFa ? '/fa/docs/tunnel/quick-start' : '/docs/tunnel/quick-start'">{{ isFa ? "نصب و اتصال" : "Install and pair" }}</a>
          <a :href="isFa ? '/fa/docs/tunnel/gozar' : '/docs/tunnel/gozar'">{{ isFa ? "مدیریت در گذر" : "Manage in Gozar" }}</a>
          <a :href="isFa ? '/fa/docs/tunnel/backpack' : '/docs/tunnel/backpack'">{{ isFa ? "مهاجرت از BackPack" : "Move from BackPack" }}</a>
          <a :href="isFa ? '/fa/docs/tunnel/benchmarks' : '/docs/tunnel/benchmarks'">{{ isFa ? "نتایج آزمون" : "Benchmarks" }}</a>
          <a href="https://github.com/theholecore/thehole-tunnel">GitHub</a>
        </nav>
      </div>
      <svg viewBox="0 0 310 124" width="310" height="124" aria-hidden="true" fill="none">
        <g stroke="#62c6fd" stroke-width="1.5">
          <path d="M37 62 C105 62 100 19 155 19 S205 62 273 62 M37 62 C105 62 100 105 155 105 S205 62 273 62" opacity=".55"/>
          <path d="M37 62H273"/>
          <circle v-for="x in [37,273]" :key="x" :cx="x" cy="62" r="22" fill="#133247"/>
        </g>
        <g fill="#b9e8ff">
          <circle v-for="x in [37,273]" :key="x" :cx="x" cy="62" r="6"/>
          <circle v-for="y in [19,62,105]" :key="y" cx="155" :cy="y" r="3.5"/>
        </g>
      </svg>
    </section>

    <div class="thc-block">
      <div class="thc-block-header">
        <h2>{{ isFa ? "نمای زنده محیط پنل گذر" : "Inside the Gozar Control Plane" }}</h2>
        <div class="thc-tabs" role="tablist">
          <button
            v-for="item in screens"
            :key="item.id"
            type="button"
            role="tab"
            :aria-selected="activeScreen === item.id"
            class="thc-tab"
            :class="{ active: activeScreen === item.id }"
            @click="activeScreen = item.id"
          >
            {{ item.label }}
          </button>
        </div>
      </div>
      <div class="thc-frame">
        <img :src="currentScreen.src" :alt="currentScreen.label" class="thc-shot" />
      </div>
      <p class="thc-caption">{{ currentScreen.caption }}</p>
    </div>

    <div class="thc-block">
      <div class="thc-block-header">
        <h2>{{ isFa ? "راه‌اندازی در چند دقیقه" : "Deploy in Minutes" }}</h2>
        <div class="thc-tabs" role="tablist">
          <button
            v-for="item in installTabs"
            :key="item.id"
            type="button"
            role="tab"
            :aria-selected="activeInstall === item.id"
            class="thc-tab"
            :class="{ active: activeInstall === item.id }"
            @click="activeInstall = item.id; copied = false"
          >
            {{ item.label }}
          </button>
        </div>
      </div>
      <div class="thc-code-box" dir="ltr">
        <pre><code>{{ currentInstall.code }}</code></pre>
        <button type="button" class="thc-copy" @click="copyInstall">
          {{ copied ? (isFa ? "کپی شد" : "Copied") : (isFa ? "کپی" : "Copy") }}
        </button>
      </div>
    </div>

    <div class="thc-cta">
      <a class="thc-btn thc-btn-primary" :href="isFa ? '/fa/docs/introduction/quick-start' : '/docs/introduction/quick-start'">
        {{ isFa ? "شروع مطالعه مستندات" : "Read the Documentation" }}
      </a>
      <a class="thc-btn thc-btn-secondary" :href="isFa ? '/fa/docs/operations/roadmap' : '/docs/operations/roadmap'">
        {{ isFa ? "مشاهده نقشه راه مهندسی" : "Explore Engineering Roadmap" }}
      </a>
    </div>
  </section>
</template>

<style scoped>
.thc-wrap {
  max-width: 1152px;
  margin: 0 auto;
  padding: 2.5rem 1.5rem 4rem;
  display: flex;
  flex-direction: column;
  gap: 2.75rem;
}

.thc-tunnel {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding: clamp(1.25rem, 3vw, 2rem);
  border: 1px solid #335169;
  border-radius: 12px;
  background: linear-gradient(115deg, #1a2834, #15222c);
}
.thc-tunnel-heading, .thc-tunnel-links {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: .6rem 1rem;
}
.thc-tunnel-heading { width: fit-content; }
.thc-tunnel h2 { margin: 0; padding: 0; border: 0; font-size: 1.35rem; font-weight: 650; }
.thc-tunnel p { margin: .75rem 0 1rem; line-height: 1.75; color: #d3dae0; }
.thc-tunnel-links a { font-size: .925rem; font-weight: 600; color: #85d4ff; }
.thc-tunnel-links a:hover { text-decoration: underline; text-underline-offset: .25em; }
.thc-tunnel svg { flex: 0 0 auto; }

.thc-grid-two {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
}

.thc-repo-card {
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid rgba(110, 110, 110, 0.3);
  background: #242424;
  text-decoration: none;
  color: #fdfdfd;
  transition: border-color 180ms cubic-bezier(0.23, 1, 0.32, 1), transform 180ms cubic-bezier(0.23, 1, 0.32, 1);
}

.thc-repo-card:hover {
  border-color: #007bb5;
  transform: translateY(-2px);
}

.thc-banner {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  display: block;
  border-bottom: 1px solid rgba(110, 110, 110, 0.25);
}

.thc-repo-body {
  padding: 1rem 1.25rem 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.thc-repo-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.thc-repo-name {
  font-family: "Geist Mono", ui-monospace, monospace;
  font-size: 0.95rem;
  font-weight: 600;
  color: #fdfdfd;
  direction: ltr;
}

.thc-repo-desc {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.65;
  color: rgba(253, 253, 253, 0.74);
}

.thc-badge {
  font-family: "Geist Mono", ui-monospace, monospace;
  font-size: 0.72rem;
  font-weight: 600;
  padding: 0.18rem 0.55rem;
  border-radius: 6px;
  color: #fdfdfd;
  white-space: nowrap;
}

.thc-badge-blue {
  background: #007bb5;
}

.thc-badge-grey {
  background: #6e6e6e;
}

.thc-block {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.thc-block-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.thc-block-header h2 {
  margin: 0;
  font-size: 1.35rem;
  font-weight: 650;
  color: #fdfdfd;
}

.thc-tabs {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  padding: 0.25rem;
  border-radius: 10px;
  background: #161616;
  border: 1px solid rgba(110, 110, 110, 0.28);
}

.thc-tab {
  border: 0;
  background: transparent;
  color: rgba(253, 253, 253, 0.7);
  padding: 0.42rem 0.85rem;
  border-radius: 7px;
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 150ms ease, color 150ms ease;
}

.thc-tab:hover {
  color: #fdfdfd;
}

.thc-tab.active {
  background: #007bb5;
  color: #fdfdfd;
}

.thc-frame {
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid rgba(110, 110, 110, 0.35);
  background: #161616;
}

.thc-shot {
  display: block;
  width: 100%;
  height: auto;
}

.thc-caption {
  margin: 0;
  font-size: 0.9rem;
  color: rgba(253, 253, 253, 0.72);
  line-height: 1.65;
}

.thc-code-box {
  position: relative;
  border-radius: 12px;
  border: 1px solid rgba(110, 110, 110, 0.32);
  background: #161616;
  padding: 1.1rem 1.25rem;
  overflow-x: auto;
}

.thc-code-box pre {
  padding-right: 4.5rem;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  margin: 0;
  font-family: "Geist Mono", ui-monospace, monospace;
  font-size: 0.85rem;
  line-height: 1.75;
  color: #fdfdfd;
}

.thc-copy {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  border: 0;
  background: #6e6e6e;
  color: #fdfdfd;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.3rem 0.65rem;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 150ms ease;
}

.thc-copy:hover {
  background: #007bb5;
}

.thc-cta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  justify-content: center;
  padding-top: 0.5rem;
}

.thc-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.68rem 1.35rem;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 150ms ease, transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}

.thc-btn:active {
  transform: scale(0.97);
}

.thc-btn-primary {
  background: #007bb5;
  color: #fdfdfd;
}

.thc-btn-primary:hover {
  background: #0d8cc7;
}

.thc-btn-secondary {
  background: #6e6e6e;
  color: #fdfdfd;
}

.thc-btn-secondary:hover {
  background: #7d7d7d;
}

@media (max-width: 768px) {
  .thc-tunnel svg { display: none; }
  .thc-grid-two {
    grid-template-columns: 1fr;
  }
  .thc-wrap {
    padding: 1.75rem 1rem 3rem;
  }
}
</style>
