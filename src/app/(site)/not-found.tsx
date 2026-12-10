import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import "@/components/projects/inner-pages.css";

export default function NotFoundPage() {
  return (
    <section className="inner-wrap state-page">
      <p className="folio-meta">Erro 404</p>
      <h1 className="inner-title">
        Página não
        <br />
        <em>encontrada.</em>
      </h1>
      <Link className="inner-button" href="/">
        <ArrowLeft size={16} /> Voltar ao início
      </Link>
    </section>
  );
}
