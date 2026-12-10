import {
  ArrowUpRight,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Plus,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

import { ContactForm } from "@/components/contact/contact-form";
import "@/components/projects/inner-pages.css";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Entre em contato com Gustavo Andrade para conversar sobre sites, sistemas e oportunidades.",
  alternates: { canonical: "/contact" },
};

const channels = [
  {
    title: "E-mail",
    label: "dev.gustavo.contato@gmail.com",
    href: "mailto:dev.gustavo.contato@gmail.com",
    Icon: Mail,
  },
  {
    title: "WhatsApp",
    label: "Conversar pelo WhatsApp",
    href: "https://wa.me/5579999191125",
    Icon: MessageCircle,
  },
  {
    title: "Instagram",
    label: "@guga_andrade__",
    href: "https://instagram.com/guga_andrade__",
    Icon: Instagram,
  },
];

const questions = [
  {
    title: "Quanto tempo leva um projeto?",
    answer:
      "Uma landing page costuma levar de 7 a 15 dias úteis. Para um site completo, a estimativa é de 3 a 6 semanas. Nos sistemas, o prazo depende dos fluxos, das integrações e das regras de negócio.",
  },
  {
    title: "Como funciona a contratação?",
    answer:
      "Primeiro conversamos sobre o objetivo e as prioridades. Depois envio uma proposta com o escopo, o cronograma, as entregas e o pagamento dividido por etapas.",
  },
  {
    title: "Você acompanha depois do lançamento?",
    answer:
      "Sim. Podemos combinar manutenção, ajustes de interface, integrações e a evolução das funcionalidades depois da entrega.",
  },
];

export default function ContactPage() {
  return (
    <div className="portfolio-inner">
      <div className="inner-wrap">
        <div className="contact-layout">
          <header className="contact-intro">
            <p className="inner-kicker">
              <span aria-hidden="true" /> Contato
            </p>
            <h1 className="inner-title">
              Vamos
              <br />
              <em>conversar?</em>
            </h1>
            <p className="contact-note">
              Tem um projeto em mente, uma vaga aberta ou uma pergunta sobre o
              meu trabalho? Pode me escrever.
            </p>
            <div className="contact-signature">
              <div className="contact-portrait">
                <Image
                  src="/profile/gustavo-hero.webp"
                  width={64}
                  height={64}
                  alt=""
                />
              </div>
              <div>
                <strong>Gustavo Andrade</strong>
                <span>
                  <MapPin size={12} aria-hidden="true" /> Aracaju, Sergipe
                </span>
              </div>
            </div>
            <address className="contact-address">
              {channels.map(({ title, label, href, Icon }) => (
                <a
                  key={title}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                >
                  <span className="contact-channel-icon">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <span className="contact-channel-label">
                    <small>{title}</small>
                    <span>{label}</span>
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ))}
            </address>
          </header>
          <ContactForm />
        </div>
        <section className="contact-questions">
          <h2>Prazos e proposta</h2>
          <div>
            {questions.map(({ title, answer }) => (
              <details key={title}>
                <summary>
                  {title}
                  <Plus size={19} aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
