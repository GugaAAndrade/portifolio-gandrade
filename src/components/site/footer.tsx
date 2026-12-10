import { ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const socials = [
  ["GitHub", "https://github.com/GugaAAndrade"],
  ["LinkedIn", "https://www.linkedin.com/in/guga-andrade/"],
  ["Instagram", "https://instagram.com/guga_andrade__"],
  ["WhatsApp", "https://wa.me/5579999191125"],
];

export function SiteFooter() {
  return (
    <footer className="folio-footer">
      <div className="folio-wrap">
        <div className="footer-lead">
          <div>
            <p className="folio-meta">
              <span className="meta-rule" /> Contato
            </p>
            <h2>
              Vamos <em>conversar?</em>
            </h2>
          </div>
          <Link href="/contact" className="folio-btn pale">
            Escrever para Gustavo <ArrowUpRight size={19} />
          </Link>
        </div>
        <div className="footer-links">
          <a href="mailto:dev.gustavo.contato@gmail.com">
            dev.gustavo.contato@gmail.com
          </a>
          <div>
            {socials.map(([label, url]) => (
              <a key={label} href={url} target="_blank" rel="noreferrer">
                {label} <ArrowUpRight size={13} />
              </a>
            ))}
          </div>
        </div>
        <div className="footer-base">
          <span>© {new Date().getFullYear()} Gustavo Andrade</span>
          <div>
            <Link href="/admin" prefetch={false}>
              Admin
            </Link>
            <a href="#conteudo">
              Voltar ao topo <ArrowUp size={13} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
