"use client";

import { Database, LayoutTemplate, Workflow, Wrench } from "lucide-react";
import { useState } from "react";
import type { StackGroup } from "@/lib/data/profile";

const icons = {
  layout: LayoutTemplate,
  database: Database,
  workflow: Workflow,
  wrench: Wrench,
};

export function StackExplorer({ groups }: { groups: StackGroup[] }) {
  const [active, setActive] = useState(0);
  const current = groups[active];
  const all = groups.flatMap((group) => group.items.map((item) => item.name));

  return (
    <>
      <div className="hm-stack-marquee" aria-hidden="true">
        <div>
          {[...all, ...all].map((name, i) => (
            <span key={i}>{name}</span>
          ))}
        </div>
      </div>
      <div className="hm-stack">
        <div className="hm-stack-tabs" role="tablist" aria-label="Áreas da stack">
          {groups.map((group, i) => {
            const Icon = icons[group.icon];
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                id={`stack-${group.id}`}
                aria-selected={i === active}
                aria-controls="stack-painel"
                onClick={() => setActive(i)}
              >
                <span className="hm-icon-box">
                  <Icon size={16} />
                </span>
                <span>
                  {group.title}
                  <small>{group.items.length} ferramentas</small>
                </span>
              </button>
            );
          })}
        </div>
        <ul
          className="hm-stack-items"
          id="stack-painel"
          role="tabpanel"
          aria-labelledby={`stack-${current.id}`}
          key={current.id}
        >
          {current.items.map((item, i) => (
            <li key={item.name} style={{ "--i": i } as React.CSSProperties}>
              <strong>
                {item.name}
                {item.tag && <span className="hm-mini-tag">{item.tag}</span>}
              </strong>
              <p>{item.where}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
