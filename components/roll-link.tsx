import type { CSSProperties } from "react";
import Link from "next/link";
import type { SiteLink } from "@/data/site";

export function RollText({ label, letters = false }: { label: string; letters?: boolean }) {
  const units = letters ? Array.from(label) : [label];

  return (
    <span className={`roll-text ${letters ? "roll-letters" : ""}`}>
      <span className="sr-only">{label}</span>
      {[0, 1].map((row) => (
        <span className="roll-row" key={row} aria-hidden="true">
          {units.map((unit, index) => (
            <span
              key={index}
              className="roll-unit"
              style={{ "--letter": index, "--reverse-letter": units.length - index - 1 } as CSSProperties}
            >
              {unit === " " ? "\u00A0" : unit}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

export function RollLink({ link, className = "", current, letters = true }: {
  link: SiteLink;
  className?: string;
  current?: boolean;
  letters?: boolean;
}) {
  const content = <RollText label={link.label} letters={letters} />;
  const classes = `roll-link ${className}`;

  return link.href.startsWith("/") ? (
    <Link className={classes} href={link.href} aria-current={current ? "page" : undefined}>{content}</Link>
  ) : (
    <a className={classes} href={link.href}>{content}</a>
  );
}
