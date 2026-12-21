"use client";

import { FormEvent, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { clubIds, clubs } from "@/lib/clubs";

type Status = "idle" | "sending" | "ok" | "dup" | "bad" | "err";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STORAGE_KEY = "facevaluefc-ticket-alerts";
const CONFIRM_EMAIL = "hello@facevaluefc.com";

type StoredAlert = {
  email: string;
  clubId: string;
  locale: string;
  source: "home" | "club" | "trip";
  savedAt: string;
};

function readStoredAlerts(): StoredAlert[] {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  const parsed = JSON.parse(raw) as unknown;
  if (!Array.isArray(parsed)) return [];
  return parsed.filter((item): item is StoredAlert => {
    if (!item || typeof item !== "object") return false;
    const row = item as Record<string, unknown>;
    return typeof row.email === "string" && typeof row.clubId === "string";
  });
}

export function AlertSignup({
  clubId,
  source,
}: {
  clubId?: string;
  source: "home" | "club" | "trip";
}) {
  const { locale, copy } = useLanguage();
  const [email, setEmail] = useState("");
  const [selectedClub, setSelectedClub] = useState(clubId ?? "");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus("sending");

    if (company.trim() !== "") {
      setStatus("ok");
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();
    const chosenClub = (clubId ?? selectedClub).trim();

    if (!EMAIL_RE.test(normalizedEmail) || normalizedEmail.length > 254) {
      setStatus("bad");
      return;
    }
    if (chosenClub && !clubIds.has(chosenClub)) {
      setStatus("bad");
      return;
    }

    try {
      const existing = readStoredAlerts();
      const duplicate = existing.some(
        (item) => item.email === normalizedEmail && item.clubId === chosenClub,
      );
      if (!duplicate) {
        existing.push({
          email: normalizedEmail,
          clubId: chosenClub,
          locale,
          source,
          savedAt: new Date().toISOString(),
        });
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
      }
      setStatus("ok");
    } catch {
      setStatus("err");
    }
  }

  const club = clubs.find((item) => item.id === (clubId ?? selectedClub));
  const lead =
    source === "club" && club
      ? locale === "es"
        ? `Avísame cuando ${club.name} abra la venta general + resumen semanal de jornadas europeas.`
        : `Alert me when ${club.name} opens general sale + weekly European matchday digest.`
      : source === "trip"
        ? copy.tripAlertLead
        : copy.alertsHomeLead;

  const mailtoHref = `mailto:${CONFIRM_EMAIL}?subject=${encodeURIComponent(
    locale === "es" ? "Alerta FaceValueFC" : "FaceValueFC alert signup",
  )}&body=${encodeURIComponent(
    locale === "es"
      ? `Quiero confirmar mi alta de alertas.\nCorreo: ${email.trim()}\nClub: ${club?.name ?? "Resumen semanal"}`
      : `Please confirm my FaceValueFC alert signup.\nEmail: ${email.trim()}\nClub: ${club?.name ?? "Weekly digest"}`,
  )}`;

  return (
    <section className="alert-card" id={source === "club" ? "club-alerts" : "alerts"}>
      <p className="kicker">{copy.alertsTitle}</p>
      <h2>{lead}</h2>
      <form onSubmit={onSubmit} className="alert-form">
        <label className="sr-only" htmlFor={`email-${source}`}>
          {copy.emailLabel}
        </label>
        <input
          id={`email-${source}`}
          type="email"
          name="email"
          autoComplete="email"
          required
          maxLength={254}
          placeholder={copy.emailPlaceholder}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        {source !== "club" ? (
          <label className="select-field">
            <span>{copy.clubAlertLabel}</span>
            <select value={selectedClub} onChange={(event) => setSelectedClub(event.target.value)}>
              <option value="">{copy.anyClub}</option>
              {clubs.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
        ) : null}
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
      {status === "ok" ? (
        <p className="form-status ok">
          {copy.signupOk}{" "}
          <a href={mailtoHref}>{copy.signupMail}</a>
        </p>
      ) : null}
      {status === "bad" ? <p className="form-status bad">{copy.signupBad}</p> : null}
      {status === "err" ? <p className="form-status bad">{copy.signupErr}</p> : null}
    </section>
  );
}
