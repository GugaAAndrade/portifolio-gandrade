"use client";

import { Check, Copy, Github, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { useState } from "react";
import { ContactForm } from "@/components/contact/contact-form";
import { contactTopics, profile } from "@/lib/data/profile";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <section id="contato" className="hm-contact">
      <div className="hm-hero-glow" aria-hidden="true" />
      <div className="hm-wrap hm-contact-grid">
        <div className="hm-contact-copy">
          <p className="hm-label hm-label-light">
            <span className="hm-label-key" aria-hidden="true" />
            <span className="hm-label-path">~/</span>
            contato
          </p>
          <h2>
            Vamos tirar sua ideia do papel.
            <em>
              Um site, um sistema ou um processo que precisa virar produto.
            </em>
          </h2>
          <p className="hm-contact-text">
            Interfaces, back-end e integrações. Conte o que você tem em mente e
            eu respondo com o que dá para fazer.
          </p>
          <div className="hm-contact-actions">
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="hm-btn hm-btn-cream"
            >
              <MessageCircle size={16} /> Chamar no WhatsApp
            </a>
            <button type="button" className="hm-btn hm-btn-ghost" onClick={copy}>
              {copied ? <Check size={15} /> : <Copy size={15} />}
              {copied ? "E-mail copiado" : "Copiar e-mail"}
            </button>
          </div>
          <a className="hm-contact-mail" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <ul className="hm-contact-socials">
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={15} /> GitHub
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={15} /> LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.instagram} target="_blank" rel="noreferrer">
                <Instagram size={15} /> Instagram
              </a>
            </li>
          </ul>
        </div>
        <div className="hm-contact-card">
          <p className="hm-contact-card-title">Sobre o que vamos falar?</p>
          <ul className="hm-topics">
            {contactTopics.map((topic) => (
              <li key={topic.title}>
                <strong>{topic.title}</strong>
                <small>{topic.detail}</small>
              </li>
            ))}
          </ul>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
