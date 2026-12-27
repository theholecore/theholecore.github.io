import { defineConfig } from "vitepress";

export default defineConfig({
  title: "theholecore",
  description: "Gozar control panel, thehole proxy core and TheHole Tunnel for Linux",
  cleanUrls: true,
  lastUpdated: true,
  appearance: "force-dark",
  head: [
    ["link", { rel: "icon", type: "image/svg+xml", href: "/logo.svg" }],
    ["link", { rel: "icon", type: "image/png", href: "/logo.png" }],
    ["meta", { name: "theme-color", content: "#1D1D1D" }],
    ["link", { rel: "preconnect", href: "https://fonts.googleapis.com" }],
    ["link", { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" }],
    [
      "link",
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500;600&family=Geist:wght@400;500;600;700&family=Vazirmatn:wght@400;500;600;700&display=swap",
      },
    ],
  ],
  themeConfig: {
    logo: "/logo.svg",
    siteTitle: "theholecore",
    search: {
      provider: "local",
      options: {
        locales: {
          fa: {
            translations: {
              button: {
                buttonText: "جستجو",
                buttonAriaLabel: "جستجو در مستندات",
              },
              modal: {
                displayDetails: "نمایش جزئیات",
                resetButtonTitle: "پاک کردن جستجو",
                backButtonTitle: "بازگشت",
                noResultsText: "نتیجه‌ای یافت نشد برای",
                footer: {
                  selectText: "انتخاب",
                  navigateText: "جابه‌جایی",
                  closeText: "بستن",
                },
              },
            },
          },
        },
      },
    },
    socialLinks: [
      { icon: "github", link: "https://github.com/theholecore" },
    ],
  },
  locales: {
    root: {
      label: "English",
      lang: "en-US",
      dir: "ltr",
      themeConfig: {
        nav: [
          { text: "Guide", link: "/docs/introduction/overview" },
          { text: "Gozar Panel", link: "/docs/panel/installation" },
          { text: "thehole Core", link: "/docs/core/overview" },
          { text: "Tunnel", link: "/docs/tunnel/quick-start" },
          { text: "Roadmap", link: "/docs/operations/roadmap" },
          {
            text: "Releases",
            items: [
              { text: "Gozar v0.3.0", link: "https://github.com/theholecore/gozar/releases/tag/v0.3.0" },
              { text: "thehole v0.2.0", link: "https://github.com/theholecore/thehole/releases/tag/v0.2.0" },
              { text: "TheHole Tunnel v0.7.0", link: "https://github.com/theholecore/thehole-tunnel/releases/tag/v0.7.0" },
            ],
          },
        ],
        sidebar: [
          {
            text: "Introduction",
            items: [
              { text: "Overview", link: "/docs/introduction/overview" },
              { text: "Quick Start", link: "/docs/introduction/quick-start" },
            ],
          },
          {
            text: "Gozar Panel",
            items: [
              { text: "Installation", link: "/docs/panel/installation" },
              { text: "Users & Quotas", link: "/docs/panel/users-and-quotas" },
              { text: "Routing & Outbounds", link: "/docs/panel/routing-and-outbounds" },
              { text: "Hosts & Subscriptions", link: "/docs/panel/hosts-and-subscriptions" },
              { text: "Security & Auth", link: "/docs/panel/security-and-auth" },
              { text: "REST & Provisioning API", link: "/docs/panel/api-reference" },
            ],
          },
          {
            text: "thehole Core & Fleet",
            items: [
              { text: "Architecture", link: "/docs/core/overview" },
              { text: "Protocols & Transports", link: "/docs/core/protocols" },
              { text: "Fleet & Edge Agent", link: "/docs/core/fleet-and-agent" },
              { text: "Split-IP & Cloudflare Worker", link: "/docs/core/split-ip-and-workers" },
            ],
          },
          {
            text: "TheHole Tunnel",
            items: [
              { text: "Install & pair two hosts", link: "/docs/tunnel/quick-start" },
              { text: "Manage with Gozar", link: "/docs/tunnel/gozar" },
              { text: "BackPack links & migration", link: "/docs/tunnel/backpack" },
              { text: "Performance & recovery", link: "/docs/tunnel/benchmarks" },
            ],
          },
          {
            text: "Operations & Roadmap",
            items: [
              { text: "RustOps & Recovery", link: "/docs/operations/rustops-and-recovery" },
              { text: "Engineering Roadmap", link: "/docs/operations/roadmap" },
            ],
          },
        ],
        editLink: {
          pattern: "https://github.com/theholecore/theholecore.github.io/edit/main/docs/:path",
          text: "Edit this page on GitHub",
        },
        footer: {
          message: "Gozar & thehole core · AGPL-3.0",
          copyright: "theholecore — Gozar & thehole",
        },
      },
    },
    fa: {
      label: "فارسی",
      lang: "fa-IR",
      dir: "rtl",
      link: "/fa/",
      title: "theholecore · گذر",
      description: "راهنمای پنل گذر، هستهٔ thehole و راه‌اندازی TheHole Tunnel در لینوکس",
      themeConfig: {
        nav: [
          { text: "راهنما", link: "/fa/docs/introduction/overview" },
          { text: "پنل گذر", link: "/fa/docs/panel/installation" },
          { text: "هسته thehole", link: "/fa/docs/core/overview" },
          { text: "تانل", link: "/fa/docs/tunnel/quick-start" },
          { text: "نقشه راه", link: "/fa/docs/operations/roadmap" },
          {
            text: "انتشارها",
            items: [
              { text: "Gozar v0.3.0", link: "https://github.com/theholecore/gozar/releases/tag/v0.3.0" },
              { text: "thehole v0.2.0", link: "https://github.com/theholecore/thehole/releases/tag/v0.2.0" },
              { text: "TheHole Tunnel v0.7.0", link: "https://github.com/theholecore/thehole-tunnel/releases/tag/v0.7.0" },
            ],
          },
        ],
        sidebar: [
          {
            text: "شروع و معرفی",
            items: [
              { text: "معرفی کلی", link: "/fa/docs/introduction/overview" },
              { text: "شروع سریع", link: "/fa/docs/introduction/quick-start" },
            ],
          },
          {
            text: "پنل گذر (Gozar)",
            items: [
              { text: "نصب و راه‌اندازی", link: "/fa/docs/panel/installation" },
              { text: "کاربران و سهمیه", link: "/fa/docs/panel/users-and-quotas" },
              { text: "روتینگ و اوت‌باند", link: "/fa/docs/panel/routing-and-outbounds" },
              { text: "هاست‌ها و سابسکریپشن", link: "/fa/docs/panel/hosts-and-subscriptions" },
              { text: "امنیت و احراز هویت", link: "/fa/docs/panel/security-and-auth" },
              { text: "مستندات API", link: "/fa/docs/panel/api-reference" },
            ],
          },
          {
            text: "هسته thehole و ناوگان",
            items: [
              { text: "معماری هسته", link: "/fa/docs/core/overview" },
              { text: "پروتکل‌ها و ترنسپورت‌ها", link: "/fa/docs/core/protocols" },
              { text: "ناوگان و ایجنت لبه", link: "/fa/docs/core/fleet-and-agent" },
              { text: "Split-IP و ورکر کلودفلر", link: "/fa/docs/core/split-ip-and-workers" },
            ],
          },
          {
            text: "TheHole Tunnel",
            items: [
              { text: "نصب و اتصال دو سرور", link: "/fa/docs/tunnel/quick-start" },
              { text: "مدیریت از گذر", link: "/fa/docs/tunnel/gozar" },
              { text: "اتصال به BackPack و مهاجرت", link: "/fa/docs/tunnel/backpack" },
              { text: "سرعت و بازیابی اتصال", link: "/fa/docs/tunnel/benchmarks" },
            ],
          },
          {
            text: "عملیات و نقشه راه",
            items: [
              { text: "RustOps و بازیابی", link: "/fa/docs/operations/rustops-and-recovery" },
              { text: "نقشه راه مهندسی", link: "/fa/docs/operations/roadmap" },
            ],
          },
        ],
        outline: { label: "در این صفحه" },
        docFooter: { prev: "صفحه قبل", next: "صفحه بعد" },
        lastUpdated: { text: "آخرین به‌روزرسانی" },
        returnToTopLabel: "بازگشت به بالا",
        sidebarMenuLabel: "فهرست مستندات",
        darkModeSwitchLabel: "حالت تاریک",
        langMenuLabel: "تغییر زبان",
        editLink: {
          pattern: "https://github.com/theholecore/theholecore.github.io/edit/main/docs/:path",
          text: "ویرایش این صفحه در GitHub",
        },
        footer: {
          message: "پنل گذر و هستهٔ thehole · AGPL-3.0",
          copyright: "theholecore — گذر و thehole",
        },
      },
    },
  },
});
