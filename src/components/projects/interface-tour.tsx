"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

export function InterfaceTour({
  scenes,
  title,
}: {
  scenes: { src: string; title: string; text: string }[];
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const count = scenes.length;
  const go = (step: number) => setIndex((index + step + count) % count);
  const place = (i: number) => {
    if (i === index) return "center";
    if (count === 2) return i > index ? "right" : "left";
    if (i === (index + 1) % count) return "right";
    if (i === (index - 1 + count) % count) return "left";
    return "back";
  };

  return (
    <section id="interface" className="study-band">
      <div className="study-wrap">
        <h2 className="study-section-title">Por dentro da interface</h2>
        <div
          className="tour-stage"
          onTouchStart={(event) => {
            const { clientX: x, clientY: y } = event.touches[0];
            touch.current = { x, y };
          }}
          onTouchEnd={(event) => {
            if (!touch.current) return;
            const { clientX, clientY } = event.changedTouches[0];
            const x = clientX - touch.current.x;
            const y = clientY - touch.current.y;
            touch.current = null;
            if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.5)
              go(x < 0 ? 1 : -1);
          }}
        >
          {scenes.map((scene, i) => (
            <div
              key={scene.src}
              className="tour-frame"
              data-place={place(i)}
              aria-hidden={i !== index}
              // The buttons below do the same for keyboard and screen readers.
              onClick={i === index ? undefined : () => setIndex(i)}
            >
              <div className="tour-bar" aria-hidden="true">
                <span />
                <span />
                <span />
                <strong>{title}</strong>
              </div>
              <Image
                src={scene.src}
                alt={`${title}: ${scene.title}`}
                width={1280}
                height={820}
                sizes="(max-width: 760px) 92vw, 900px"
              />
            </div>
          ))}
        </div>
        <div className="tour-caption">
          <button
            type="button"
            aria-label="Tela anterior"
            onClick={() => go(-1)}
          >
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          {/* All captions share one cell, so the height never jumps. */}
          <div className="tour-texts" aria-live="polite">
            {scenes.map((scene, i) => (
              <div key={scene.src} data-on={i === index ? "" : undefined}>
                <h3>{scene.title}</h3>
                <p>{scene.text}</p>
              </div>
            ))}
          </div>
          <button type="button" aria-label="Próxima tela" onClick={() => go(1)}>
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="tour-dots">
          {scenes.map((scene, i) => (
            <button
              key={scene.src}
              type="button"
              aria-label={`Ver tela: ${scene.title}`}
              aria-current={i === index ? "true" : undefined}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
