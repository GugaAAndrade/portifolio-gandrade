"use client";

import { useQuery } from "@tanstack/react-query";
import {
  ArrowUpRight,
  FolderKanban,
  Globe,
  Inbox,
  LayoutDashboard,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { leadsQuery } from "@/lib/admin/client";
import { cn } from "@/lib/utils";

const items = [
  { href: "/admin", label: "Início", icon: LayoutDashboard },
  { href: "/admin/projects", label: "Projetos", icon: FolderKanban },
  { href: "/admin/no-ar", label: "No ar", icon: Globe },
  { href: "/admin/leads", label: "Mensagens", icon: Inbox },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const leads = useQuery(leadsQuery);
  const unread = (leads.data ?? []).filter(
    (lead) => !lead.read && !lead.archived,
  ).length;

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="site-theme min-h-dvh md:grid md:grid-cols-[232px_minmax(0,1fr)]">
      <aside className="border-border/70 flex items-center justify-between gap-4 border-b px-4 py-3 md:sticky md:top-0 md:h-dvh md:flex-col md:items-stretch md:justify-start md:border-r md:border-b-0 md:p-5">
        <Link href="/admin" className="flex items-center gap-3 rounded-lg">
          <span className="admin-mark" aria-hidden="true">
            g/a
          </span>
          <span className="font-semibold tracking-tight">Admin</span>
        </Link>

        <nav
          aria-label="Admin"
          className="border-border bg-background fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t pb-[env(safe-area-inset-bottom)] md:static md:mt-5 md:grid-cols-1 md:gap-1 md:border-0 md:bg-transparent md:pb-0"
        >
          {items.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/admin" ? pathname === href : pathname.startsWith(href);
            const badge = href === "/admin/leads" && unread > 0;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex min-h-14 flex-col items-center justify-center gap-1 text-xs font-medium transition-colors md:min-h-11 md:flex-row md:justify-start md:gap-3 md:rounded-lg md:px-3 md:text-[15px]",
                  active
                    ? "text-foreground md:bg-accent [&>svg]:text-primary"
                    : "text-muted-foreground hover:text-foreground md:hover:bg-accent/60",
                )}
              >
                <Icon className="size-5 md:size-[18px]" aria-hidden="true" />
                {label}
                {badge ? (
                  <span className="bg-primary text-primary-foreground absolute top-1.5 left-[calc(50%+8px)] min-w-5 rounded-full px-1.5 text-center text-xs leading-5 font-semibold md:static md:ml-auto">
                    {unread}
                    <span className="sr-only"> novas</span>
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex gap-1 md:mt-auto md:flex-col">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground hover:text-foreground flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm"
          >
            <ArrowUpRight className="size-[18px]" aria-hidden="true" />
            Ver o site
          </a>
          <button
            type="button"
            onClick={logout}
            className="text-muted-foreground hover:text-foreground flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-3 text-sm"
          >
            <LogOut className="size-[18px]" aria-hidden="true" />
            Sair
          </button>
        </div>
      </aside>

      <main className="min-w-0 px-4 pt-7 pb-28 md:px-10 md:pt-10 md:pb-16">
        <div className="mx-auto max-w-[1080px]">{children}</div>
      </main>
    </div>
  );
}
