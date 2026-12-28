import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

import { getAdminSession } from "@/lib/auth/admin-session";
import { isLegacyProject } from "@/lib/data/seed";
import { readLiveChoices, saveLiveChoices } from "@/lib/db/live-projects";
import { getProjects } from "@/lib/db/projects";
import {
  defaultLiveChoices,
  liveChoicesSchema,
  liveOptions,
} from "@/lib/home/live-projects";

async function currentOptions() {
  const projects = await getProjects();
  return liveOptions(
    projects.filter((project) => !isLegacyProject(project.slug)),
  );
}

export async function GET() {
  if (!(await getAdminSession()))
    return NextResponse.json(
      { error: "Sua sessão acabou. Entre de novo." },
      { status: 401 },
    );

  try {
    const [options, saved] = await Promise.all([
      currentOptions(),
      readLiveChoices(),
    ]);
    const items = (saved ?? defaultLiveChoices).filter((item) =>
      options.some((option) => option.slug === item.slug),
    );
    return NextResponse.json({ options, items });
  } catch {
    return NextResponse.json(
      { error: "Não consegui ler a lista no banco" },
      { status: 500 },
    );
  }
}

export async function PUT(req: Request) {
  if (!(await getAdminSession()))
    return NextResponse.json(
      { error: "Sua sessão acabou. Entre de novo." },
      { status: 401 },
    );

  const parsed = liveChoicesSchema.safeParse(
    await req.json().catch(() => null),
  );
  if (!parsed.success)
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Dados inválidos" },
      { status: 400 },
    );

  const options = await currentOptions();
  if (
    parsed.data.some(
      (item) => !options.some((option) => option.slug === item.slug),
    )
  )
    return NextResponse.json(
      { error: "Um dos projetos não está mais no site. Recarregue a página." },
      { status: 400 },
    );

  try {
    await saveLiveChoices(parsed.data);
  } catch {
    return NextResponse.json(
      { error: "Não consegui salvar no banco" },
      { status: 500 },
    );
  }
  revalidatePath("/");
  return NextResponse.json({ items: parsed.data });
}
