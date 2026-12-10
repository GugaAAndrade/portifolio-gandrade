import { loadEnvConfig } from "@next/env";
import { cert, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { portfolioProjects } from "../src/lib/data/seed";

async function main() {
  loadEnvConfig(process.cwd());
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!projectId || !clientEmail || !privateKey)
    throw new Error("Configure as credenciais do Firebase Admin.");

  const db = getFirestore(
    initializeApp({ credential: cert({ projectId, clientEmail, privateKey }) }),
  );
  const projects = db.collection("projects");
  const existing = await projects.select("slug").get();
  const slugs = new Set(existing.docs.map((doc) => doc.get("slug")));
  const missing = portfolioProjects.filter(
    (project) => !slugs.has(project.slug),
  );
  if (!missing.length) {
    console.log("Todos os projetos já estão cadastrados.");
    return;
  }

  for (const project of missing) {
    const created = await db.runTransaction(async (transaction) => {
      const sameSlug = await transaction.get(
        projects.where("slug", "==", project.slug).limit(1),
      );
      if (!sameSlug.empty) return false;
      // Covers ship with the website; editors can add a hosted override later.
      transaction.create(projects.doc(project.slug), {
        ...project,
        coverImage: null,
      });
      return true;
    });
    console.log(
      `${project.title}: ${created ? "cadastrado" : "já cadastrado"}`,
    );
  }
}

main().catch((error) => {
  console.error(
    error instanceof Error ? error.message : "Falha ao cadastrar projetos.",
  );
  process.exitCode = 1;
});
