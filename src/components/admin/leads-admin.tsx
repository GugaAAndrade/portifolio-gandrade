"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Archive,
  ArchiveRestore,
  ArrowLeft,
  Check,
  Copy,
  Mail,
  MailOpen,
  Trash2,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import * as React from "react";

import {
  ConfirmDialog,
  LoadState,
  PageHeader,
} from "@/components/admin/admin-ui";
import { Button } from "@/components/ui/button";
import { adminFetch, formatDate, leadsQuery } from "@/lib/admin/client";
import type { AdminLead } from "@/lib/admin/types";
import { cn } from "@/lib/utils";

const { queryKey } = leadsQuery;

function replyHref(lead: AdminLead) {
  const quote = lead.message
    .slice(0, 1200)
    .split("\n")
    .map((line) => `> ${line}`)
    .join("\n");
  const body = `Oi, ${lead.name.split(" ")[0]}!\n\n\n\n${quote}`;
  return `mailto:${encodeURIComponent(lead.email)}?subject=${encodeURIComponent("Seu contato pelo meu site")}&body=${encodeURIComponent(body)}`;
}

export function LeadsAdmin() {
  const qc = useQueryClient();
  const query = useQuery(leadsQuery);
  const asked = useSearchParams().get("m");
  const [openId, setOpenId] = React.useState<string | null>(asked);
  const [showArchived, setShowArchived] = React.useState(false);
  const [removing, setRemoving] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  const leads = query.data ?? [];
  const list = leads.filter((lead) => Boolean(lead.archived) === showArchived);
  const open = leads.find((lead) => lead.id === openId);
  const archivedCount = leads.filter((lead) => lead.archived).length;

  const patchLocal = (id: string, patch: Partial<AdminLead>) =>
    qc.setQueryData<AdminLead[]>(queryKey, (old) =>
      old?.map((lead) => (lead.id === id ? { ...lead, ...patch } : lead)),
    );

  const update = useMutation({
    mutationFn: ({
      id,
      ...patch
    }: Pick<AdminLead, "id" | "read" | "archived">) =>
      adminFetch(`/api/admin/leads/${id}`, "PATCH", patch),
    onMutate: ({ id, ...patch }) => patchLocal(id, patch),
    onError: () => qc.invalidateQueries({ queryKey }),
  });

  const remove = useMutation({
    mutationFn: (id: string) => adminFetch(`/api/admin/leads/${id}`, "DELETE"),
    onSuccess: (_data, id) => {
      setRemoving(false);
      setOpenId(null);
      qc.setQueryData<AdminLead[]>(queryKey, (old) =>
        old?.filter((lead) => lead.id !== id),
      );
    },
  });

  // Vale também para a mensagem aberta direto pelo Início.
  const { mutate: markRead } = update;
  const unreadOpenId = open && !open.read ? open.id : null;
  const seen = React.useRef<string | null>(null);
  React.useEffect(() => {
    if (!unreadOpenId || seen.current === unreadOpenId) return;
    seen.current = unreadOpenId;
    markRead({ id: unreadOpenId, read: true });
  }, [unreadOpenId, markRead]);

  const select = (id: string | null) => {
    seen.current = null;
    setCopied(false);
    setOpenId(id);
  };

  const copy = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Mensagens"
        text="O que as pessoas escreveram no formulário de contato do site."
      >
        {archivedCount || showArchived ? (
          <Button
            variant="outline"
            onClick={() => {
              setShowArchived(!showArchived);
              select(null);
            }}
          >
            {showArchived
              ? "Voltar para a caixa"
              : `Arquivadas (${archivedCount})`}
          </Button>
        ) : null}
      </PageHeader>

      <div className="mt-8">
        <LoadState query={query} />
        {update.error ? (
          <p role="alert" className="admin-error mb-4">
            {update.error.message}
          </p>
        ) : null}

        {query.data && !list.length && !open ? (
          <p className="border-border/70 text-muted-foreground border-t py-10">
            {showArchived
              ? "Nenhuma mensagem arquivada."
              : "Caixa vazia. Quando alguém escrever pelo site, aparece aqui."}
          </p>
        ) : null}

        {list.length || open ? (
          <div className="border-border/70 grid border-t lg:grid-cols-[340px_minmax(0,1fr)]">
            <ul
              className={cn(
                "divide-border/70 lg:border-border/70 divide-y lg:max-h-[calc(100dvh-14rem)] lg:overflow-y-auto lg:border-r",
                open && "hidden lg:block",
              )}
            >
              {list.map((lead) => (
                <li key={lead.id}>
                  <button
                    type="button"
                    onClick={() => select(lead.id)}
                    aria-current={lead.id === openId ? "true" : undefined}
                    className={cn(
                      "hover:bg-accent/50 block w-full cursor-pointer px-3 py-4 text-left",
                      lead.id === openId && "bg-accent",
                    )}
                  >
                    <span className="flex items-center gap-2">
                      {!lead.read ? (
                        <span className="bg-primary size-2 shrink-0 rounded-full">
                          <span className="sr-only">Nova</span>
                        </span>
                      ) : null}
                      <span
                        className={cn(
                          "truncate",
                          lead.read ? "text-foreground/85" : "font-semibold",
                        )}
                      >
                        {lead.name}
                      </span>
                    </span>
                    <span className="text-muted-foreground mt-1 line-clamp-2 text-sm">
                      {lead.message}
                    </span>
                    <span className="text-muted-foreground mt-1.5 block text-[13px] tabular-nums">
                      {formatDate(lead.createdAt)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            {open ? (
              <article className="min-w-0 py-5 lg:px-8 lg:py-6">
                <Button
                  variant="ghost"
                  size="sm"
                  className="mb-3 -ml-3 lg:hidden"
                  onClick={() => select(null)}
                >
                  <ArrowLeft aria-hidden="true" /> Todas
                </Button>
                <h2 className="text-2xl font-semibold tracking-tight">
                  {open.name}
                </h2>
                <p className="text-muted-foreground mt-1 flex flex-wrap items-center gap-x-3">
                  <span className="break-all">{open.email}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copy(open.email)}
                  >
                    {copied ? (
                      <Check aria-hidden="true" />
                    ) : (
                      <Copy aria-hidden="true" />
                    )}
                    {copied ? "Copiado" : "Copiar e-mail"}
                  </Button>
                </p>
                <p className="text-muted-foreground text-sm tabular-nums">
                  {formatDate(open.createdAt)}
                </p>
                <p className="my-7 max-w-[68ch] text-base leading-relaxed break-words whitespace-pre-line">
                  {open.message}
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button asChild>
                    <a href={replyHref(open)}>
                      <Mail aria-hidden="true" /> Responder
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      update.mutate({ id: open.id, archived: !open.archived });
                      select(null);
                    }}
                  >
                    {open.archived ? (
                      <ArchiveRestore aria-hidden="true" />
                    ) : (
                      <Archive aria-hidden="true" />
                    )}
                    {open.archived ? "Devolver à caixa" : "Arquivar"}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      update.mutate({ id: open.id, read: false });
                      select(null);
                    }}
                  >
                    <MailOpen aria-hidden="true" /> Marcar como nova
                  </Button>
                  <Button variant="ghost" onClick={() => setRemoving(true)}>
                    <Trash2 aria-hidden="true" /> Apagar
                  </Button>
                </div>
              </article>
            ) : (
              <p className="text-muted-foreground hidden place-items-center p-10 lg:grid">
                Escolha uma mensagem para ler.
              </p>
            )}
          </div>
        ) : null}
      </div>

      <ConfirmDialog
        open={removing && Boolean(open)}
        title={`Apagar a mensagem de ${open?.name}?`}
        text="Ela some de vez. Se quiser só tirar da caixa, use Arquivar."
        action="Apagar"
        pending={remove.isPending}
        error={remove.error?.message}
        onConfirm={() => open && remove.mutate(open.id)}
        onClose={() => {
          setRemoving(false);
          remove.reset();
        }}
      />
    </>
  );
}
