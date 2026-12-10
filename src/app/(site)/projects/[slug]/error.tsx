"use client";

import { ArrowLeft, RotateCcw } from "lucide-react";
import Link from "next/link";
import "./case-study.css";

export default function ProjectError({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="study study-state">
      <div className="study-wrap">
        <p className="study-label">Falha no carregamento</p>
        <h1>O projeto não carregou.</h1>
        <div className="study-actions">
          <button className="study-action" type="button" onClick={reset}>
            Tentar de novo <RotateCcw size={16} aria-hidden="true" />
          </button>
          <Link className="study-back" href="/projects">
            <ArrowLeft size={16} aria-hidden="true" /> Ver todos os projetos
          </Link>
        </div>
      </div>
    </div>
  );
}
