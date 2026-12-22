import clubsSummary from "./clubs-summary.json";

type ScopeType = "match" | "club";

type Env = {
  DB: D1Database;
  BREVO_API_KEY?: string;
  RESEND_API_KEY?: string;
  FROM_EMAIL: string;
  ALLOWED_ORIGIN: string;
};

type ClubSummary = {
  name: string;
  official_ticket_url: string;
  normal_match: string;
  big_match: string;
  european_match: string | null;
  sale_window: string;
  membership_required: boolean;
  p1_travel_url: string | null;
};

type SubscribeBody = {
  email?: unknown;
  scope_type?: unknown;
  club_slug?: unknown;
  fixture_id?: unknown;
  fixture_label?: unknown;
  locale?: unknown;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clubs = clubsSummary as Record<string, ClubSummary>;

function corsHeaders(request: Request, env: Env): HeadersInit {
  const origin = request.headers.get("Origin") ?? "";
  const allowed = new Set(
    [env.ALLOWED_ORIGIN, "https://www.facevaluefc.com", "http://localhost:3000"].filter(Boolean),
  );
  const allowOrigin = allowed.has(origin) ? origin : env.ALLOWED_ORIGIN;
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "content-type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function json(request: Request, env: Env, body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...corsHeaders(request, env) },
  });
}

function html(body: string, status = 200): Response {
  return new Response(body, {
    status,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function clubGuideUrl(slug: string): string {
  return `https://facevaluefc.com/clubs/${slug}/`;
}

function confirmationHtml(opts: {
  club: ClubSummary;
  slug: string;
  scope: ScopeType;
  fixtureLabel: string;
  token: string;
}): string {
  const hospitality = opts.club.p1_travel_url
    ? `<p>If general sale is closed, P1 Travel is Official Authorised Hospitality for club-issued seats: <a href="${opts.club.p1_travel_url}">${opts.club.p1_travel_url}</a>. This is not unauthorised resale.</p>`
    : `<p>If general sale is closed, use only Official Authorised Hospitality listed on the FaceValueFC club guide. FaceValueFC does not link to touts.</p>`;
  const scopeLine =
    opts.scope === "match" && opts.fixtureLabel
      ? `<p>You asked for alerts for <strong>${opts.fixtureLabel}</strong>.</p>`
      : `<p>You asked for ${opts.club.name} ticket-drop alerts.</p>`;
  const european = opts.club.european_match
    ? `; European match ${opts.club.european_match}`
    : "";

  return `<!doctype html>
<html lang="en">
  <body style="font-family:Arial,sans-serif;color:#0B1220;line-height:1.5">
    <h1>FaceValueFC alert confirmation</h1>
    ${scopeLine}
    <p>Official ${opts.club.name} face-value range: ${opts.club.normal_match} (normal match); ${opts.club.big_match} (big match)${european}.</p>
    <p>Sale window: ${opts.club.sale_window}</p>
    <p>Membership required: ${opts.club.membership_required ? "yes" : "no"}.</p>
    <p>Primary route: official club box office <a href="${opts.club.official_ticket_url}">${opts.club.official_ticket_url}</a>.</p>
    ${hospitality}
    <p>Club guide: <a href="${clubGuideUrl(opts.slug)}">${clubGuideUrl(opts.slug)}</a></p>
    <p>You will get two more focused emails: a sale-window or hospitality drop alert, and a T-10 day matchday checklist. FaceValueFC alerts are 100% free.</p>
    <p><a href="https://alerts.facevaluefc.com/api/unsubscribe?token=${encodeURIComponent(opts.token)}">Unsubscribe in 1 click</a></p>
  </body>
</html>`;
}

async function sendConfirmation(env: Env, to: string, subject: string, htmlBody: string): Promise<void> {
  const from = env.FROM_EMAIL || "hello@facevaluefc.com";
  if (env.BREVO_API_KEY) {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "api-key": env.BREVO_API_KEY,
      },
      body: JSON.stringify({
        sender: { email: from, name: "FaceValueFC" },
        to: [{ email: to }],
        subject,
        htmlContent: htmlBody,
      }),
    });
    if (!response.ok) throw new Error(`Brevo send failed: ${response.status}`);
    return;
  }
  if (env.RESEND_API_KEY) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: `FaceValueFC <${from}>`,
        to: [to],
        subject,
        html: htmlBody,
      }),
    });
    if (!response.ok) throw new Error(`Resend send failed: ${response.status}`);
    return;
  }
  throw new Error("No email provider configured");
}

async function handleSubscribe(request: Request, env: Env): Promise<Response> {
  let body: SubscribeBody;
  try {
    body = (await request.json()) as SubscribeBody;
  } catch {
    return json(request, env, { ok: false, error: "invalid_json" }, 400);
  }

  const email = asString(body.email).toLowerCase();
  const scope = asString(body.scope_type) as ScopeType;
  const clubSlug = asString(body.club_slug);
  const fixtureId = asString(body.fixture_id);
  const fixtureLabel = asString(body.fixture_label).slice(0, 180);
  const club = clubs[clubSlug];

  if (!EMAIL_RE.test(email) || email.length > 254) {
    return json(request, env, { ok: false, error: "invalid_email" }, 400);
  }
  if (scope !== "match" && scope !== "club") {
    return json(request, env, { ok: false, error: "invalid_scope" }, 400);
  }
  if (!club) {
    return json(request, env, { ok: false, error: "unknown_club" }, 400);
  }
  if (scope === "match" && (!fixtureId || !fixtureLabel)) {
    return json(request, env, { ok: false, error: "missing_fixture" }, 400);
  }

  const storedFixtureId = scope === "match" ? fixtureId : "";
  const storedFixtureLabel = scope === "match" ? fixtureLabel : "";
  const existing = await env.DB.prepare(
    `SELECT id, unsubscribe_token, unsubscribed_at
     FROM subscribers
     WHERE email = ? AND scope_type = ? AND club_slug = ? AND fixture_id = ?`,
  )
    .bind(email, scope, clubSlug, storedFixtureId)
    .first<{ id: number; unsubscribe_token: string; unsubscribed_at: string | null }>();

  const token = existing?.unsubscribe_token ?? crypto.randomUUID();
  const now = new Date().toISOString();

  if (existing) {
    await env.DB.prepare(
      `UPDATE subscribers
       SET fixture_label = ?, unsubscribed_at = NULL, created_at = ?
       WHERE id = ?`,
    )
      .bind(storedFixtureLabel, now, existing.id)
      .run();
  } else {
    await env.DB.prepare(
      `INSERT INTO subscribers
        (email, scope_type, club_slug, fixture_id, fixture_label, unsubscribe_token, created_at, unsubscribed_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, NULL)`,
    )
      .bind(email, scope, clubSlug, storedFixtureId, storedFixtureLabel, token, now)
      .run();
  }

  try {
    await sendConfirmation(
      env,
      email,
      scope === "match" ? `FaceValueFC alert: ${storedFixtureLabel}` : `FaceValueFC ${club.name} ticket alerts`,
      confirmationHtml({ club, slug: clubSlug, scope, fixtureLabel: storedFixtureLabel, token }),
    );
  } catch (error) {
    return json(
      request,
      env,
      { ok: false, error: "email_failed", detail: error instanceof Error ? error.message : "send_failed" },
      502,
    );
  }

  return json(request, env, { ok: true });
}

async function handleUnsubscribe(request: Request, env: Env): Promise<Response> {
  const token = new URL(request.url).searchParams.get("token")?.trim() ?? "";
  if (!token) return html("<p>Missing unsubscribe token.</p>", 400);

  const result = await env.DB.prepare(
    `UPDATE subscribers SET unsubscribed_at = ? WHERE unsubscribe_token = ? AND unsubscribed_at IS NULL`,
  )
    .bind(new Date().toISOString(), token)
    .run();

  if (!result.meta.changes) {
    return html("<p>This FaceValueFC alert link is already unsubscribed or invalid.</p>");
  }
  return html("<p>You are unsubscribed from FaceValueFC ticket alerts.</p>");
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(request, env) });
    }
    if (request.method === "GET" && url.pathname === "/api/health") {
      return json(request, env, { ok: true, service: "facevaluefc-alerts" });
    }
    if (request.method === "GET" && url.pathname === "/api/unsubscribe") {
      return handleUnsubscribe(request, env);
    }
    if (request.method === "POST" && url.pathname === "/api/subscribe") {
      return handleSubscribe(request, env);
    }
    return json(request, env, { ok: false, error: "not_found" }, 404);
  },
};
