import type { CSSProperties } from "react";
import { profile } from "@/data/site";

export function BrandRing({ names = profile.brands }: { names?: string[] }) {

  return (
    <div className="ring-stage" aria-hidden="true">
      <div className="ring-tilt">
        <div className="ring">
          {names.map((name, index) => (
            <span className="ring-name" key={index} style={{ "--angle": `${(index / names.length) * 360}deg` } as CSSProperties}>
              {name}
            </span>
          ))}
        </div>
      </div>
      <div className="ring-still">{Array.from(new Set(names)).join("  ·  ")}</div>
    </div>
  );
}
