import Image from "next/image";
import type { CSSProperties } from "react";
import { splash } from "@/content";

/** Caricamento iniziale con il logo (1,2 s). Decorativo: nascosto alle tecnologie assistive. */
export function Splash() {
  if (!splash.enabled) return null;
  return (
    <div
      className="splash"
      aria-hidden="true"
      style={{ "--splash-ms": `${splash.durationMs}ms` } as CSSProperties}
    >
      <div className="splash__inner">
        <Image
          src="/logo-flex-fitness.png"
          alt=""
          width={4327}
          height={1690}
          preload
          fetchPriority="high"
          sizes="(min-width: 768px) 320px, 240px"
          className="splash__logo"
        />
        <span className="splash__bar">
          <i />
        </span>
      </div>
    </div>
  );
}
