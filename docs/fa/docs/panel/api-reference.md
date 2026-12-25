# مستندات REST و Provisioning API

تمام مسیرهای مدیریتی زیر پیشوند `/api/v1` قرار دارند و خلاصه OpenAPI در `GET /api/v1/openapi.json` ارائه می‌شود.

## گروه‌های اصلی اندپوینت

| گروه | نمونه مسیرها |
| :--- | :--- |
| احراز هویت | `GET /auth/status`, `POST /auth/login`, `POST /auth/2fa/enroll`, `POST /auth/passkeys/register/start` |
| کنترل هسته | `GET /zurvan/status`, `POST /zurvan/reload`, `POST /zurvan/keygen/structured`, `POST /zurvan/reality-check` |
| شبکه و روتینگ | `GET/POST /inbounds`, `GET/POST/PUT /outbounds`, `GET/POST/PUT /routing-rules`, `GET/PUT /dns`, `POST /diagnostics/route-trace` |
| کاربران و ترافیک | `GET/POST /users`, `PUT /users/{id}`, `GET /users/{id}/traffic`, `POST /users/bulk`, `GET /traffic/rollups` |
| هاست و سابسکریپشن | `GET/PUT /hosts`, `GET /hosts/preview/{user_id}`, `GET/PUT /subscriptions/settings`, `GET /sub/{token}` |
| ناوگان و ایجنت | `GET/POST /nodes`, `PUT /nodes/{id}/inbounds`, `POST /nodes/{id}/agent-key/rotate`, `POST /agent/heartbeat`, `POST /agent/traffic/snapshot`, `GET /agent/sync` |
| ورکر و سیستم | `GET/POST /workers`, `GET/POST /system/backups`, `POST /system/tls/issue`, `GET /system/version` |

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
