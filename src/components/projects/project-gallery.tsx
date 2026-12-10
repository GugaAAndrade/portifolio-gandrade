"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export function ProjectGallery({
  images,
  title,
  captions = {},
}: {
  images: string[];
  title: string;
  captions?: Record<string, string>;
}) {
  const [failed, setFailed] = useState<string[]>([]);
  const visible = images.filter((src) => !failed.includes(src));
  const [viewport, carousel] = useEmblaCarousel({
    loop: visible.length > 1,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const current = Math.min(selected, visible.length - 1);
  const activeSrc = visible[current];

  function removeFailed(src: string) {
    setFailed((previous) =>
      previous.includes(src) ? previous : [...previous, src],
    );
  }

  useEffect(() => {
    if (!carousel) return;
    const onSelect = () => setSelected(carousel.selectedScrollSnap());
    carousel.on("select", onSelect).on("reInit", onSelect);
    return () => {
      carousel.off("select", onSelect).off("reInit", onSelect);
    };
  }, [carousel]);

  if (!activeSrc) return null;

  function controls() {
    if (visible.length < 2) return null;
    return (
      <div className="study-gallery-controls">
        <button
          type="button"
          onClick={() => carousel?.scrollPrev()}
          aria-label="Imagem anterior"
        >
          <ArrowLeft size={17} />
        </button>
        <span aria-live="polite">
          {current + 1} / {visible.length}
        </span>
        <button
          type="button"
          onClick={() => carousel?.scrollNext()}
          aria-label="Próxima imagem"
        >
          <ArrowRight size={17} />
        </button>
      </div>
    );
  }

  return (
    <figure className="study-gallery" aria-label={`Galeria de ${title}`}>
      <div className="study-frame">
        <div ref={viewport} className="study-viewport">
          <div className="study-track">
            {visible.map((src, index) => (
              <div key={src} className="study-slide">
                <Image
                  onError={() => removeFailed(src)}
                  src={src}
                  alt={captions[src] || `${title}, imagem ${index + 1}`}
                  fill
                  sizes="(max-width: 820px) 92vw, 54vw"
                  priority={index === 0}
                  unoptimized={/^https?:/i.test(src)}
                />
              </div>
            ))}
          </div>
        </div>
        <button
          className="study-enlarge"
          type="button"
          aria-label="Ampliar imagem"
          onClick={() => {
            dialog.current?.showModal();
            setExpanded(true);
          }}
        >
          <Maximize2 size={16} aria-hidden="true" />
        </button>
      </div>
      <figcaption>
        <span>{captions[activeSrc] || title}</span>
        {controls()}
      </figcaption>
      {visible.length > 1 && (
        <div
          className="study-thumbnails"
          role="group"
          aria-label="Selecionar imagem"
        >
          {visible.map((src, index) => (
            <button
              key={src}
              type="button"
              aria-pressed={current === index}
              aria-label={`Ver imagem ${index + 1}`}
              onClick={() => carousel?.scrollTo(index)}
            >
              <Image
                src={src}
                fill
                sizes="50px"
                alt=""
                unoptimized={/^https?:/i.test(src)}
              />
            </button>
          ))}
        </div>
      )}
      <dialog
        className="study-dialog"
        ref={dialog}
        aria-label={`Imagem ampliada de ${title}`}
        onClose={() => setExpanded(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            carousel?.scrollPrev();
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            carousel?.scrollNext();
          }
        }}
      >
        {expanded && (
          <div className="study-dialog-shell">
            <button
              className="study-dismiss"
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label="Fechar imagem ampliada"
            >
              <X size={20} />
            </button>
            <div className="study-lightbox-image">
              <Image
                src={activeSrc}
                alt={captions[activeSrc] || title}
                fill
                sizes="95vw"
                unoptimized={/^https?:/i.test(activeSrc)}
              />
            </div>
            <div className="study-dialog-caption">
              <span>{captions[activeSrc] || title}</span>
              {controls()}
            </div>
          </div>
        )}
      </dialog>
    </figure>
  );
}
