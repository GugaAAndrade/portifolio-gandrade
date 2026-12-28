import "server-only";

import { NextResponse } from "next/server";

import { getAdminSession } from "@/lib/auth/admin-session";
import { adminDb } from "@/lib/firebase/admin";

export function fail(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

/** Confere o login e o banco antes de rodar a rota, sempre com erro legível. */
export async function withAdmin(
  run: (db: NonNullable<ReturnType<typeof adminDb>>) => Promise<Response>,
) {
  if (!(await getAdminSession()))
    return fail("Sua sessão acabou. Entre de novo.", 401);
  const db = adminDb();
  if (!db) return fail("O banco de dados não está configurado.", 500);
  try {
    return await run(db);
  } catch (error) {
    console.error("Falha em rota do admin", error);
    return fail("O banco de dados não respondeu. Tente de novo.", 500);
  }
}
