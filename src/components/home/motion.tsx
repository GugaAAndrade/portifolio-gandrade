"use client";

import { useEffect, useState } from "react";

/**
 * Efeitos de scroll da home:
 * - marca `data-in` nos elementos com `data-reveal` quando entram na tela;
 * - paralaxe do texto do hero e inclinação 3D do retrato seguindo o mouse.
 */
export function ScrollEffects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (reduce || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.setAttribute("data-in", ""));
      return;
    }
    document.documentElement.classList.add("hm-js");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-in", "");
            countUp(entry.target as HTMLElement);
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    targets.forEach((el) => io.observe(el));

    const hero = document.getElementById("inicio");
    const copy = hero?.querySelector<HTMLElement>(".hx-copy");
    const photo = hero?.querySelector<HTMLElement>(".hx-photo");
    const flow = hero?.querySelector<HTMLElement>(".hx-flow");
    let frame = 0;
    let mx = 0;
    let my = 0;
    function paint() {
      const y = Math.min(window.scrollY, 900);
      if (copy) copy.style.transform = `translateY(${(-y * 0.05).toFixed(1)}px)`;
      if (photo)
        photo.style.transform = `translate(${(mx * 10).toFixed(1)}px, ${(y * 0.08 + my * 8).toFixed(1)}px)`;
      if (flow)
        flow.style.transform = `translate(${(mx * -18).toFixed(1)}px, ${(y * -0.04 + my * -14).toFixed(1)}px)`;
    }
    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(paint);
    }
    function onMove(e: PointerEvent) {
      if (e.pointerType !== "mouse" || !hero) return;
      const r = hero.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width - 0.5;
      my = (e.clientY - r.top) / r.height - 0.5;
      schedule();
    }
    function onLeave() {
      mx = 0;
      my = 0;
      schedule();
    }
    window.addEventListener("scroll", schedule, { passive: true });
    hero?.addEventListener("pointermove", onMove, { passive: true });
    hero?.addEventListener("pointerleave", onLeave);
    paint();
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      hero?.removeEventListener("pointermove", onMove);
      hero?.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return null;
}

/** Anima os números de `[data-count]` de 0 até o valor final. */
function countUp(root: HTMLElement) {
  const el = root.querySelector<HTMLElement>("[data-count]");
  const out = el?.querySelector("span");
  if (!el || !out) return;
  const target = Number(el.dataset.count);
  const plain = el.hasAttribute("data-plain");
  const from = plain ? target - 12 : 0;
  const started = performance.now();
  function tick(now: number) {
    const t = Math.min((now - started) / 1400, 1);
    const v = Math.round(from + (target - from) * (1 - Math.pow(1 - t, 3)));
    out!.textContent = plain ? String(v) : v.toLocaleString("pt-BR");
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/** Tela de abertura em estilo terminal, exibida uma vez por sessão. */
const bootLines = [
  "carregando projetos",
  "conectando automações",
  "montando a interface",
  "pronto",
];

export function Preloader() {
  const [state, setState] = useState<"on" | "leaving" | "off">("on");
  const [count, setCount] = useState(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("hm-intro") === "1";
      sessionStorage.setItem("hm-intro", "1");
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = seen || reduce ? 0 : 1300;
    const started = performance.now();
    let frame = 0;
    function tick(now: number) {
      const t = duration ? Math.min((now - started) / duration, 1) : 1;
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * 100));
      if (t < 1) frame = requestAnimationFrame(tick);
      else {
        setState(duration ? "leaving" : "off");
        if (duration) window.setTimeout(() => setState("off"), 750);
      }
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  if (state === "off") return null;
  return (
    <div className="hm-preloader" data-state={state} aria-hidden="true">
      <div className="hm-pre-term">
        <p className="hm-pre-top">
          <i />
          <i />
          <i />
          <span>gustavo-andrade.dev</span>
        </p>
        <ol className="hm-pre-lines">
          <li>
            <b>$</b> iniciar portfólio
          </li>
          {bootLines.map((line, i) =>
            count >= (i + 1) * 25 ? (
              <li key={line}>
                <b className="ok">✓</b> {line}
              </li>
            ) : null,
          )}
        </ol>
        <div className="hm-pre-bar">
          <i style={{ transform: `scaleX(${count / 100})` }} />
        </div>
        <span className="hm-pre-count">{String(count).padStart(3, "0")}%</span>
      </div>
    </div>
  );
}
