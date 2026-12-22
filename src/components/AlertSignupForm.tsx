"use client";

import { FormEvent, useId, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

type Status = "idle" | "sending" | "ok" | "bad" | "err" | "offline";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type AlertScope = "match" | "club";

export function AlertSignupForm({
  scope,
  clubSlug,
  clubName,
  fixtureId,
  fixtureLabel,
  compact = false,
}: {
  scope: AlertScope;
  clubSlug: string;
  clubName: string;
  fixtureId?: string;
  fixtureLabel?: string;
  compact?: boolean;
}) {
  const { locale, copy } = useLanguage();
  const formId = useId();
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [open, setOpen] = useState(!compact);
  const [status, setStatus] = useState<Status>("idle");

  const apiUrl = process.env.NEXT_PUBLIC_ALERTS_API_URL?.trim() ?? "";
  const heading =
    scope === "club"
      ? copy.clubAlertHeading.replace("{club}", clubName)
      : copy.matchAlertHeading;
  const lead = scope === "club" ? copy.clubAlertLead : copy.matchAlertLead;

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus("sending");

    if (company.trim() !== "") {
      setStatus("ok");
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (!EMAIL_RE.test(normalizedEmail) || normalizedEmail.length > 254) {
      setStatus("bad");
      return;
    }

    if (!apiUrl) {
      setStatus("offline");
      return;
    }

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          email: normalizedEmail,
          scope_type: scope,
          club_slug: clubSlug,
          fixture_id: scope === "match" ? fixtureId ?? "" : "",
          fixture_label: scope === "match" ? fixtureLabel ?? "" : "",
          locale,
        }),
      });
      if (!response.ok) {
        setStatus("err");
        return;
      }
      setStatus("ok");
    } catch {
      setStatus("err");
    }
  }

  return (
    <section
      className={compact ? `alert-card alert-card-compact${open ? "" : " is-closed"}` : "alert-card"}
      id={scope === "club" ? "club-alerts" : undefined}
    >
      {compact && !open ? (
        <button type="button" className="alert-trigger" onClick={() => setOpen(true)}>
          {copy.matchAlertTrigger}
        </button>
      ) : (
        <>
          <p className="kicker">{copy.alertsTitle}</p>
          <h2>{heading}</h2>
          <p className="alert-lead">{lead}</p>
          <ul className="alert-points">
            <li>{copy.alertEmail1}</li>
            <li>{copy.alertEmail2}</li>
            <li>{copy.alertEmail3}</li>
          </ul>
          <p className="fine-print">{copy.alertFreeNote}</p>
          <form onSubmit={onSubmit} className="alert-form">
            <label className="sr-only" htmlFor={`${formId}-email`}>
              {copy.emailLabel}
            </label>
            <input
              id={`${formId}-email`}
              type="email"
              name="email"
              autoComplete="email"
              required
              maxLength={254}
              placeholder={copy.emailPlaceholder}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <input
              className="hp"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={company}
              onChange={(event) => setCompany(event.target.value)}
              name="company"
            />
            <button type="submit" disabled={status === "sending"}>
              {status === "sending" ? copy.signupSending : copy.signup}
            </button>
          </form>
          <p className="fine-print">{copy.privacyNote}</p>
          {status === "ok" ? <p className="form-status ok">{copy.signupOk}</p> : null}
          {status === "bad" ? <p className="form-status bad">{copy.signupBad}</p> : null}
          {status === "err" ? <p className="form-status bad">{copy.signupErr}</p> : null}
          {status === "offline" ? <p className="form-status note">{copy.signupOffline}</p> : null}
        </>
      )}
    </section>
  );
}
