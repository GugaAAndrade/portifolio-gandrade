"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { leadSchema, type LeadInput } from "@/lib/schemas";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  async function sendMessage(values: LeadInput) {
    setStatus("idle");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) {
        setStatus("error");
        return;
      }
      reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      className="contact-form"
      aria-label="Enviar uma mensagem para Gustavo"
      noValidate
      onChange={() => {
        if (status !== "idle") setStatus("idle");
      }}
      onSubmit={handleSubmit(sendMessage)}
    >
      <div className="contact-form-intro">
        <h2>Escreva uma mensagem</h2>
        <p>Respondo em até 24 horas úteis.</p>
      </div>
      <div className="contact-field">
        <label htmlFor="name">Seu nome</label>
        <input
          id="name"
          autoComplete="name"
          placeholder="Como posso te chamar?"
          required
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          {...register("name")}
        />
        {errors.name && (
          <span id="name-error" className="contact-error">
            {errors.name.message}
          </span>
        )}
      </div>
      <div className="contact-field">
        <label htmlFor="email">Seu e-mail</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="voce@exemplo.com"
          required
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email")}
        />
        {errors.email && (
          <span id="email-error" className="contact-error">
            {errors.email.message}
          </span>
        )}
      </div>
      <div className="contact-field">
        <label htmlFor="message">Mensagem</label>
        <textarea
          id="message"
          rows={4}
          placeholder="Me conta o que você tem em mente."
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
        />
        {errors.message && (
          <span id="message-error" className="contact-error">
            {errors.message.message}
          </span>
        )}
      </div>
      <button type="submit" className="inner-button" disabled={isSubmitting}>
        {isSubmitting ? "Enviando" : "Enviar mensagem"}
        {isSubmitting ? (
          <Loader2 className="contact-spin" size={18} aria-hidden="true" />
        ) : (
          <ArrowUpRight size={18} aria-hidden="true" />
        )}
      </button>
      {status === "success" && (
        <p className="contact-feedback" role="status">
          Mensagem enviada. Obrigado pelo contato!
        </p>
      )}
      {status === "error" && (
        <p className="contact-error" role="alert">
          O envio falhou. Tente de novo ou{" "}
          <a href="mailto:dev.gustavo.contato@gmail.com">
            fale comigo por e-mail
          </a>
          .
        </p>
      )}
    </form>
  );
}
