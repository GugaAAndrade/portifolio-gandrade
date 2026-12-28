import { ProjectEditor } from "@/components/admin/project-editor";

export default async function AdminProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProjectEditor key={slug} slug={slug === "novo" ? undefined : slug} />;
}
