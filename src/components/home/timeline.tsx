"use client";

import { ArrowUpRight, Briefcase, GraduationCap, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { TimelineItem, TimelineKind } from "@/lib/data/profile";

const monthNames = [
  "jan", "fev", "mar", "abr", "mai", "jun",
  "jul", "ago", "set", "out", "nov", "dez",
];

const kinds: Record<TimelineKind, { label: string; icon: typeof Briefcase }> = {
  trabalho: { label: "Experiência", icon: Briefcase },
  freelance: { label: "Freelancer", icon: Sparkles },
  mentoria: { label: "Mentoria", icon: GraduationCap },
};

function period(item: TimelineItem) {
  const from = item.yearOnly
    ? `${item.start[0]}`
    : `${monthNames[item.start[1] - 1]} ${item.start[0]}`;
  if (item.current) return `${from} — hoje`;
  if (!item.end) return from;
  return `${from} — ${monthNames[item.end[1] - 1]} ${item.end[0]}`;
}

function duration(item: TimelineItem) {
  if (!item.end) return null;
  const months =
    (item.end[0] - item.start[0]) * 12 + (item.end[1] - item.start[1]) + 1;
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts = [];
  if (years) parts.push(`${years} ${years > 1 ? "anos" : "ano"}`);
  if (rest) parts.push(`${rest} ${rest > 1 ? "meses" : "mês"}`);
  return parts.join(" e ");
}

/** Trajetória em linha vertical; o trilho se preenche conforme a rolagem. */
export function Timeline({ items }: { items: TimelineItem[] }) {
  const root = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let frame = 0;
    function paint() {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const mid = window.innerHeight * 0.6;
      const p = Math.min(Math.max((mid - r.top) / r.height, 0), 1);
      el.style.setProperty("--p", p.toFixed(3));
    }
    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(paint);
    }
    paint();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <ol className="tlv" ref={root}>
      {items.map((item, i) => {
        const Icon = kinds[item.kind].icon;
        const length = duration(item);
        return (
          <li
            key={item.slug}
            className="tlv-item"
            data-kind={item.kind}
            data-reveal
            style={{ "--i": i } as React.CSSProperties}
          >
            <div className="tlv-when">
              <span>{period(item)}</span>
              {length && <small>{length}</small>}
            </div>
            <span className="tlv-dot" aria-hidden="true">
              <Icon size={14} />
            </span>
            <article className="tlv-card">
              <header>
                <div>
                  <h3>{item.title}</h3>
                  <p>
                    <strong>{item.org}</strong> · {item.where}
                  </p>
                </div>
                <span className="tlv-kind">{kinds[item.kind].label}</span>
              </header>
              <ul>
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              {item.link && (
                <Link href={item.link} className="hm-text-link">
                  Ver projeto <ArrowUpRight size={14} />
                </Link>
              )}
            </article>
          </li>
        );
      })}
    </ol>
  );
}
