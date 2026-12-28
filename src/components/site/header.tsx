"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const items = [
  { label: "Sobre", id: "sobre" },
  { label: "Trabalhos", id: "projetos" },
  { label: "Todos os projetos", id: "todos", href: "/projects" },
  { label: "Trajetória", id: "journey" },
  { label: "Stack", id: "stack" },
  { label: "Contato", id: "contato" },
];

export function Wordmark() {
  return (
    <span className="folio-wordmark">
      <span className="folio-monogram" aria-hidden="true">
        g<span>/</span>a
      </span>
      Gustavo Andrade
    </span>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [expanded, setExpanded] = useState(false);
  const [section, setSection] = useState("");
  const [overHero, setOverHero] = useState(isHome);
  const toggle = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    function update() {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current)
        bar.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 420);
        last = y;
      }
    }
    function onScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  useEffect(() => {
    if (!isHome) return;
    let frame = 0;
    function check() {
      const hero = document.getElementById("inicio");
      setOverHero(hero ? hero.getBoundingClientRect().bottom > 72 : false);
      const passed = items.filter((item) => {
        const el = document.getElementById(item.id);
        return el && el.getBoundingClientRect().top <= 140;
      });
      setSection(passed.at(-1)?.id ?? "");
    }
    function onScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(check);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [isHome]);

  useEffect(() => {
    if (!expanded) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setExpanded(false);
        toggle.current?.focus();
      }
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [expanded]);

  const tone = isHome && overHero && !expanded ? "clear" : "light";

  return (
    <header
      className="folio-header"
      data-tone={tone}
      data-hidden={(hidden && !expanded) || undefined}
    >
      <span className="header-progress" ref={bar} aria-hidden="true" />
      <div className="folio-wrap header-row">
        <Link
          href="/#inicio"
          aria-label="Gustavo Andrade, início"
          onClick={() => setExpanded(false)}
        >
          <Wordmark />
        </Link>
        <nav
          className={expanded ? "main-nav is-open" : "main-nav"}
          id="navegacao"
          aria-label="Menu principal"
        >
          {items.map((item, index) => {
            const active = isHome
              ? section === item.id
              : pathname.startsWith("/projects") && item.id === "todos";
            return (
              <Link
                key={item.id}
                href={item.href ?? `/#${item.id}`}
                aria-current={active ? "location" : undefined}
                onClick={() => setExpanded(false)}
              >
                <span className="nav-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="header-actions">
          <a
            className="header-contact"
            href="https://wa.me/5579999191125"
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={14} /> Fale comigo
          </a>
          <button
            ref={toggle}
            className="nav-toggle"
            aria-label={expanded ? "Fechar menu" : "Abrir menu"}
            aria-expanded={expanded}
            aria-controls="navegacao"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
