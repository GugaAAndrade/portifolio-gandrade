"use client";

import {
  Check,
  CreditCard,
  Database,
  FileText,
  Image as ImageIcon,
  Link2,
  type LucideIcon,
  Printer,
  RefreshCw,
  RotateCcw,
  ScanBarcode,
  Search,
  UserRound,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import type { FlowIcon } from "@/lib/data/case-studies";

const icons: Record<FlowIcon, LucideIcon> = {
  check: Check,
  database: Database,
  file: FileText,
  image: ImageIcon,
  link: Link2,
  payment: CreditCard,
  person: UserRound,
  print: Printer,
  refresh: RefreshCw,
  scan: ScanBarcode,
  search: Search,
};

export function StudyFlow({
  title,
  steps,
}: {
  title: string;
  steps: { icon: FlowIcon; title: string; detail: string; sample: string }[];
}) {
  const ref = useRef<HTMLElement>(null);
  const last = steps.length - 1;
  // Starts complete, so the route reads fine without scripts or motion.
  const [current, setCurrent] = useState(last);

  useEffect(() => {
    const node = ref.current;
    if (!node || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setCurrent(0);
      },
      { threshold: 0.45 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (current >= last) return;
    const timer = setTimeout(() => setCurrent(current + 1), 1300);
    return () => clearTimeout(timer);
  }, [current, last]);

  return (
    <figure className="study-flow" ref={ref}>
      <figcaption>
        {title}
        <button type="button" onClick={() => setCurrent(0)}>
          <RotateCcw size={14} aria-hidden="true" /> Ver de novo
        </button>
      </figcaption>
      <ol className="flow-route">
        {steps.map((step, i) => {
          const Icon = icons[step.icon];
          return (
            <li
              key={step.title}
              className="flow-stop"
              data-on={i <= current ? "" : undefined}
              data-current={i === current ? "" : undefined}
              data-passed={i < current ? "" : undefined}
            >
              <span className="flow-icon" aria-hidden="true">
                <Icon size={30} strokeWidth={1.8} />
              </span>
              <strong>{step.title}</strong>
              <span>{step.detail}</span>
              <code>{step.sample}</code>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
