import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const tones = { glacier: "bg-glacier", mist: "mist-section", night: "dark-section" };

/** A titled section. */
export function Section({ id, title, intro, action, children, tone = "glacier" }: {
  id: string; index?: string; label?: string; title: string; intro?: ReactNode; action?: ReactNode; children?: ReactNode; tone?: keyof typeof tones;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("py-[clamp(4.5rem,11vh,8rem)]", tones[tone])}>
      <div className="wrap">
        <div data-reveal="rise" className="mx-auto max-w-2xl text-center">
          <h2 id={`${id}-title`} className="text-h2">{title}</h2>
          {intro && <p className="mt-4 text-muted">{intro}</p>}
          {action && <div className="mt-5">{action}</div>}
        </div>
        {children && <div className="mt-12">{children}</div>}
      </div>
    </section>
  );
}
