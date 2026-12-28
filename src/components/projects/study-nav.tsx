"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function StudyNav({
  title,
  sections,
  liveUrl,
}: {
  title: string;
  sections: { id: string; label: string }[];
  liveUrl?: string | null;
}) {
  const [active, setActive] = useState(sections[0]?.id);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = sections[0]?.id;
      for (const { id } of sections) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top < window.innerHeight * 0.4) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [sections]);

  // Keep the current item visible when the bar scrolls sideways on phones.
  useEffect(() => {
    const bar = list.current;
    const link = bar?.querySelector<HTMLElement>('[aria-current="true"]');
    if (bar && link)
      bar.scrollTo({ left: link.offsetLeft - 20, behavior: "smooth" });
  }, [active]);

  return (
    <nav className="study-nav" aria-label="Seções deste projeto">
      <div className="study-wrap">
        <strong>{title}</strong>
        <div className="study-nav-list" ref={list}>
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
            >
              {label}
            </a>
          ))}
        </div>
        {liveUrl && (
          <a
            className="study-nav-live"
            href={liveUrl}
            target="_blank"
            rel="noreferrer"
          >
            Visitar <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        )}
      </div>
    </nav>
  );
}
