"use client";

import { FormEvent, useMemo, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { checkSeller } from "@/lib/scamCheck";

const EXAMPLES = [
  "stubhub.com",
  "viagogo.com",
  "realmadrid.com",
  "athletic-club.eus",
  "DM on X asking for bank transfer",
  "PDF screenshot",
];

export function ScamChecker() {
  const { locale, copy } = useLanguage();
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState("");
  const result = useMemo(() => (submitted ? checkSeller(submitted) : null), [submitted]);

  function runCheck(value: string) {
    const next = value.trim();
    setQuery(next);
    setSubmitted(next);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    runCheck(query);
  }

  return (
    <section className="scam-checker" aria-labelledby="scam-checker-title">
      <h2 id="scam-checker-title">{copy.scamCheckerTitle}</h2>
      <p className="page-lead">{copy.scamCheckerLead}</p>
      <form className="scam-checker-form" onSubmit={onSubmit}>
        <label>
          <span className="sr-only">{copy.scamCheckerTitle}</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={copy.scamCheckerPlaceholder}
            autoComplete="off"
          />
        </label>
        <button type="submit" className="lime-btn">
          {copy.scamCheckerSubmit}
        </button>
      </form>
      <p className="fine-print">{copy.scamCheckerExamples}</p>
      <div className="scam-example-row">
        {EXAMPLES.map((example) => (
          <button key={example} type="button" className="ghost-btn scam-example" onClick={() => runCheck(example)}>
            {example}
          </button>
        ))}
      </div>
      {result ? (
        <article className={`scam-verdict scam-verdict-${result.kind}`} aria-live="polite">
          <p className="kicker">{copy.navScam}</p>
          <h3>{result.title[locale]}</h3>
          <p>{result.advice[locale]}</p>
          {result.officialUrl ? (
            <p>
              <a className="lime-btn" href={result.officialUrl} target="_blank" rel="noopener noreferrer">
                {copy.officialPortal}
              </a>
            </p>
          ) : null}
        </article>
      ) : null}
    </section>
  );
}
