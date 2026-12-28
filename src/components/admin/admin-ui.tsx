"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";

export function PageHeader({
  title,
  text,
  children,
}: {
  title: string;
  text?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-3xl font-semibold tracking-tight text-balance">
          {title}
        </h1>
        {text ? (
          <p className="text-muted-foreground mt-2 max-w-[60ch] text-[15px]">
            {text}
          </p>
        ) : null}
      </div>
      {children ? (
        <div className="flex shrink-0 flex-wrap gap-2">{children}</div>
      ) : null}
    </header>
  );
}

/** Carregando, erro com nova tentativa, ou nada. */
export function LoadState({
  query,
}: {
  query: { isLoading: boolean; error: Error | null; refetch: () => unknown };
}) {
  if (query.isLoading)
    return (
      <div className="grid gap-3" role="status">
        <span className="sr-only">Carregando…</span>
        {[0, 1, 2].map((i) => (
          <div key={i} className="bg-muted/60 h-20 animate-pulse rounded-xl" />
        ))}
      </div>
    );
  if (!query.error) return null;
  return (
    <div
      role="alert"
      className="border-border flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4"
    >
      <p className="admin-error">{query.error.message}</p>
      <Button variant="outline" size="sm" onClick={() => query.refetch()}>
        Tentar de novo
      </Button>
    </div>
  );
}

export function ConfirmDialog({
  open,
  title,
  text,
  action,
  pending,
  error,
  onConfirm,
  onClose,
}: {
  open: boolean;
  title: string;
  text: string;
  action: string;
  pending?: boolean;
  error?: string;
  onConfirm: () => void;
  onClose: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="site-theme max-w-md">
        <DialogTitle className="pr-6 leading-snug">{title}</DialogTitle>
        <DialogDescription className="text-[15px] leading-relaxed">
          {text}
        </DialogDescription>
        {error ? (
          <p role="alert" className="admin-error">
            {error}
          </p>
        ) : null}
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button variant="destructive" onClick={onConfirm} disabled={pending}>
            {pending ? "Aguarde…" : action}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
