import "@/components/projects/inner-pages.css";

export default function LoadingProjects() {
  return (
    <div className="portfolio-inner">
      <div className="inner-wrap inner-pending" role="status">
        <p className="inner-kicker">Portfólio de desenvolvimento</p>
        <h1 className="inner-title">
          Arquivo de
          <br />
          <em>projetos.</em>
        </h1>
        <p className="inner-meta">Carregando projetos…</p>
        <div className="archive-loading" aria-hidden="true">
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}
