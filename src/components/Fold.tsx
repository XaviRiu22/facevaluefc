"use client";

import { useState, type ReactNode } from "react";

/** Always open on desktop. On mobile the heading toggles the content, which stays in the HTML. */
export function Fold({
  title,
  id,
  level: Heading = "h2",
  as: Wrapper = "section",
  className,
  children,
}: {
  title: string;
  id?: string;
  level?: "h2" | "h3";
  as?: "section" | "div" | "article";
  className?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Wrapper className={`fold${open ? " is-open" : ""}${className ? ` ${className}` : ""}`}>
      <Heading id={id} className="fold-head">
        {title}
        <button
          type="button"
          className="fold-toggle only-mobile"
          aria-expanded={open}
          aria-label={title}
          onClick={() => setOpen((value) => !value)}
        />
      </Heading>
      <div className="fold-body">{children}</div>
    </Wrapper>
  );
}
