type LogoTone = "icon" | "on-dark" | "on-light";

const F_PATH = "M205 145 H622 V176 A72 72 0 0 0 622 320 V351 H395 V654 H205 Z";

export function LogoMark({
  tone = "icon",
  className,
  title,
}: {
  tone?: LogoTone;
  className?: string;
  title?: string;
}) {
  const fill = tone === "on-dark" ? "#FFFFFF" : "#0B1220";
  const circle = tone === "icon" ? "#FFFFFF" : "#84CC16";
  const labelled = Boolean(title);

  return (
    <svg
      className={className}
      viewBox="0 0 800 800"
      role={labelled ? "img" : undefined}
      aria-hidden={labelled ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {tone === "icon" ? <rect width="800" height="800" fill="#84CC16" /> : null}
      <path fill={fill} d={F_PATH} />
      <circle cx="523" cy="463" r="87" fill={circle} />
    </svg>
  );
}

export function BrandLockup({
  tone,
  className,
}: {
  tone: "on-dark" | "on-light";
  className?: string;
}) {
  return (
    <span className={className ? `brand-lockup ${className}` : "brand-lockup"}>
      <LogoMark tone={tone} className="brand-lockup-mark" />
      <span className="brand-lockup-word">FaceValueFC</span>
    </span>
  );
}
