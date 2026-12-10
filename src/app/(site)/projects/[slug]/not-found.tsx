import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import "./case-study.css";

export default function ProjectNotFound() {
  return (
    <div className="study study-state">
      <div className="study-wrap">
        <p className="study-label">Erro 404</p>
        <h1>Projeto não encontrado.</h1>
        <Link className="study-back" href="/projects">
          <ArrowLeft size={16} /> Ver todos os projetos
        </Link>
      </div>
    </div>
  );
}
