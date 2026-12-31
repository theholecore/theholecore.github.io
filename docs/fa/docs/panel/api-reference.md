# مستندات REST و Provisioning API

تمام مسیرهای مدیریتی زیر پیشوند `/api/v1` قرار دارند و خلاصه OpenAPI در `GET /api/v1/openapi.json` ارائه می‌شود.

## گروه‌های اصلی اندپوینت

| گروه | نمونه مسیرها |
| :--- | :--- |
| احراز هویت | `GET /auth/status`, `POST /auth/login`, `POST /auth/2fa/enroll`, `POST /auth/passkeys/register/start`, `POST /auth/telegram-miniapp`, `POST /auth/temp-key` |
| کنترل هسته | `GET /zurvan/status`, `POST /zurvan/reload`, `POST /zurvan/keygen/structured`, `POST /zurvan/reality-check` |
| شبکه و روتینگ | `GET/POST /inbounds`, `GET/POST/PUT /outbounds`, `GET/POST/PUT /routing-rules`, `GET/PUT /dns`, `POST /diagnostics/route-trace` |
| کاربران و آنالیتیکس | `GET/POST /users`, `PUT /users/{id}`, `GET /users/{id}/online-ips`, `POST /users/bulk`, `POST /users/cleanup-expired`, `GET /analytics/users-stats`, `GET /analytics/nodes/{id}/resources` |
| هاست و سابسکریپشن | `GET/PUT /hosts`, `GET /hosts/preview/{user_id}`, `GET/PUT /subscriptions/settings`, `GET/PUT /subscriptions/advanced-settings`, `GET/PUT /full-client-templates`, `GET/PUT /admins/{id}/sub-branding`, `GET /sub/{token}` |
| وب‌هوک، نقش‌ها و کلیدها | `GET/PUT /webhooks/settings`, `GET/POST /webhooks/outbox`, `GET/PUT /roles`, `GET/POST/PUT /system/api-keys`, `GET/PUT /system/cleanup-settings`, `GET/PUT /system/telegram-miniapp` |
| ناوگان و ایجنت | `GET/POST /nodes`, `PUT /nodes/{id}/inbounds`, `POST/GET /nodes/{id}/commands`, `POST /nodes/{id}/agent-key/rotate`, `POST /agent/heartbeat`, `POST /agent/traffic/snapshot`, `GET /agent/sync` |
| ورکر و سیستم | `GET/POST /workers`, `GET/POST /system/backups`, `POST /system/tls/issue`, `GET /system/version` |

## SDK پایتون و ربات مدیریتی تلگرام

- **کتابخانه رسمی Async پایتون:** `sdk/python/didvan_sdk/` (پوشش کاربران، آنالیتیکس، وب‌هوک‌ها، نقش‌ها، سابسکریپشن و بکاپ).
- **ربات مدیریتی مستقل:** `companion/didvan-bot/` (ربات مدیریت تلگرام متصل به REST API).

## فیلدهای اینباند Split-IP

برای [دو نود مدیریت‌شده](../core/split-ip-and-workers) در ساخت توسعه، مقدار `share_address_strategy` را `custom` و `share_host_override` را IP آپلود بگذارید. مسیرهای جدول به محتوای رشته‌های JSON پس از بازخوانی اشاره می‌کنند.

| فیلد | کاربرد |
| --- | --- |
| `transport_json.node_pair` | دو شناسهٔ UUID متفاوت برای نودهای `upload` و `download` |
| `transport_json.download_settings` | آدرس دانلود در `server` و گزینه‌های اختیاری `port`، `path`، `host`، `server_name`، `xmux` و `xPaddingBytes` |
| `tls_json.download` | هویت کامل و اختیاری دانلود. با حذف این بخش، هویت اصلی مشترک می‌شود. |

کلیدهای خصوصی سرور را در فیلدهای انتقال و [خروجی عمومی](./hosts-and-subscriptions) قرار ندهید. اشتراک را به مالک آپلود تخصیص دهید.

## الگوی ساخت Idempotent کاربر

سرویس فروش/ربات خارجی باید با کلید `provisioning` و یک `operation_id` پایدار درخواست بزند:

```bash
curl -X POST https://YOUR_PANEL_DOMAIN/api/v1/users \
  -H "Authorization: Bearer YOUR_PROVISIONING_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "customer-001",
    "inbound_ids": ["INBOUND_UUID"],
    "traffic_limit_bytes": 53687091200,
    "reset_strategy": "no_reset",
    "ip_limit": 2,
    "lifetime_seconds": 2592000,
    "operation_id": "11111111-2222-4333-8444-555555555555"
  }'
```

- ارسال مجدد با همان `operation_id` و بدنه یکسان کد `200` با همان کاربر برمی‌گرداند.
- تغییر بدنه یا تکرار نام کاربری کد `409 Conflict` برمی‌گرداند.
