"use client";

import { signInWithEmailAndPassword } from "firebase/auth";
import { Loader2, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { firebaseAuth } from "@/lib/firebase/client";

function loginError(error: unknown) {
  const code = (error as { code?: string })?.code ?? "";
  if (/invalid-credential|wrong-password|user-not-found|invalid-email/.test(code))
    return "E-mail ou senha incorretos.";
  if (code.includes("too-many-requests"))
    return "Muitas tentativas. Espere alguns minutos e tente de novo.";
  if (code.includes("network-request-failed"))
    return "Sem conexão. Confira a internet e tente de novo.";
  return code || !(error instanceof Error)
    ? "Não consegui entrar. Tente de novo."
    : error.message;
}

export default function AdminLoginForm() {
  const router = useRouter();
  const search = useSearchParams();
  // Só volta para páginas do próprio admin.
  const wanted = search.get("next") ?? "";
  const next = /^\/admin(\/|$)/.test(wanted) ? wanted : "/admin";

  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const form = new FormData(e.currentTarget as HTMLFormElement);
    const email = String(form.get("email") ?? "");
    const password = String(form.get("password") ?? "");

    try {
      // Validate Firebase config early to show a clear message.
      firebaseAuth();

      const userCred = await signInWithEmailAndPassword(
        firebaseAuth(),
        email,
        password,
      );
      const idToken = await userCred.user.getIdToken();

      const res = await fetch("/api/auth/session", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ idToken }),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? "Falha ao criar sessão");
      }

      router.push(next);
      router.refresh();
    } catch (err) {
      setError(loginError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-border/70 bg-card p-6 shadow-[0_24px_120px_-70px_rgba(0,0,0,0.75)]">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-120px] h-[220px] w-[380px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[hsl(var(--brand-from)/0.25)] via-[hsl(var(--brand-to)/0.15)] to-transparent blur-3xl" />
        <div className="absolute bottom-[-140px] right-[-140px] h-[240px] w-[240px] rounded-full bg-[hsl(var(--brand-to)/0.15)] blur-3xl" />
      </div>

      <div className="flex items-start gap-3">
        <span className="inline-flex size-11 items-center justify-center rounded-[calc(var(--radius)-4px)] bg-primary text-primary-foreground">
          <Lock className="size-5" />
        </span>
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Entrar no admin</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Acesso restrito. Use seu e-mail autorizado.
          </p>
        </div>
      </div>

      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium">
            E-mail
          </label>
          <Input id="email" name="email" type="email" autoComplete="username" required />
        </div>
        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-medium">
            Senha
          </label>
          <Input id="password" name="password" type="password" autoComplete="current-password" required />
        </div>

        {error ? <p role="alert" className="text-sm text-[#ff9c9c]">{error}</p> : null}

        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="mr-2 size-4 animate-spin" />
              Entrando…
            </>
          ) : (
            "Entrar"
          )}
        </Button>
      </form>

      <div className="mt-5 flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px w-full bg-border/70" />
        <span>ou</span>
        <span className="h-px w-full bg-border/70" />
      </div>

      <Button asChild variant="outline" className="mt-4 w-full">
        <Link href="/">Voltar ao site</Link>
      </Button>
    </div>
  );
}
