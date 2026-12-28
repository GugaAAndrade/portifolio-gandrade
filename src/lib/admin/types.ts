import type { ProjectInput } from "@/lib/schemas";

export type AdminProject = ProjectInput & {
  /** Vazio enquanto o projeto só existe no código do site. */
  id: string | null;
  /** Imagem que representa o projeto na lista. */
  screen: string | null;
  /** Imagens antigas cujo armazenamento não existe mais. */
  lostImages: number;
  /** Se existe uma versão no código, remover do banco volta para ela. */
  hasCodeVersion: boolean;
};

export type AdminLead = {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt?: number;
  read?: boolean;
  archived?: boolean;
};
