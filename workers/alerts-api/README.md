# FaceValueFC alerts API

Email-only ticket alerts for FaceValueFC. This Cloudflare Worker stores subscribers in D1 and sends the instant confirmation email through Brevo or Resend.

## Deploy

From `workers/alerts-api/`:

```bash
npx wrangler d1 create facevaluefc-alerts
npx wrangler d1 execute facevaluefc-alerts --remote --file=./schema.sql
npx wrangler deploy
```

After `d1 create`, paste the returned `database_id` into `wrangler.toml`.

Set one email provider secret before deploy:

```bash
npx wrangler secret put BREVO_API_KEY
# or
npx wrangler secret put RESEND_API_KEY
```

`FROM_EMAIL` defaults to `hello@facevaluefc.com`. `ALLOWED_ORIGIN` defaults to `https://facevaluefc.com`.

Point the static site at the Worker:

```bash
NEXT_PUBLIC_ALERTS_API_URL=https://alerts.facevaluefc.com/api/subscribe
```

## Routes

- `POST /api/subscribe` — validate email, upsert the subscriber, send the confirmation email
- `GET /api/unsubscribe?token=...` — 1-click unsubscribe
- `GET /api/health` — liveness check
