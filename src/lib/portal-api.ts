import { createServerFn } from "@tanstack/react-start";

// Função que roda SOMENTE no servidor (Vercel). O navegador só recebe os
// e-mails, documentos e lixeira se a matrícula e a senha estiverem certas.
export const entrarPortal = createServerFn({ method: "POST" })
  .inputValidator((data: { matricula: string; senha: string }) => ({
    matricula: typeof data?.matricula === "string" ? data.matricula.trim().slice(0, 32) : "",
    senha: typeof data?.senha === "string" ? data.senha.slice(0, 64) : "",
  }))
  .handler(async ({ data }) => {
    const m = await import("@/lib/mock-data");
    if (data.matricula !== m.CREDENCIAIS.matricula || data.senha !== m.CREDENCIAIS.senha) {
      // Pequena espera em cada erro: deixa adivinhar a senha bem mais lento.
      await new Promise((r) => setTimeout(r, 700));
      return { ok: false as const };
    }
    const content = { emails: m.emails, documentos: m.documentos, lixeira: m.lixeira };
    return { ok: true as const, content: JSON.parse(JSON.stringify(content)) as PortalContent };
  });

type M = typeof import("@/lib/mock-data");
export type PortalContent = { emails: M["emails"]; documentos: M["documentos"]; lixeira: M["lixeira"] };
