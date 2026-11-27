import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { createContext, useContext, useEffect, useState } from "react";
import { Brasao } from "@/components/Brasao";
import { getUser, signOut, type AuthUser } from "@/lib/auth";
import type { Email, Documento } from "@/lib/mock-data";
import { entrarPortal, type PortalContent } from "@/lib/portal-api";

// Conteúdo do portal, entregue pelo servidor depois do login.
const PortalContext = createContext<PortalContent | null>(null);
function usePortal(): PortalContent {
  const c = useContext(PortalContext);
  if (!c) throw new Error("usePortal() usado antes do login");
  return c;
}
import { Mail, FileText, Trash2, LogOut, Menu, Search, ArrowLeft } from "lucide-react";

type Aba = "emails" | "documentos" | "lixeira";

export const Route = createFileRoute("/portal")({
  head: () => ({
    meta: [
      { title: "Portal do Servidor — Prefeitura de Nova Aurora" },
      {
        name: "description",
        content:
          "Caixa interna de mensagens, documentos e lixeira do Portal do Servidor da Prefeitura de Nova Aurora.",
      },
    ],
  }),
  component: PortalPage,
});

function PortalPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [aba, setAba] = useState<Aba>("emails");
  const [menuAberto, setMenuAberto] = useState(false);

  const [content, setContent] = useState<PortalContent | null>(null);

  useEffect(() => {
    const u = getUser();
    if (!u || !u.senha) {
      signOut();
      navigate({ to: "/login" });
      return;
    }
    // Pede o conteúdo ao servidor (ele confere a senha de novo).
    entrarPortal({ data: { matricula: u.matricula, senha: u.senha } })
      .then((res) => {
        if (res.ok) {
          setUser(u);
          setContent(res.content);
        } else {
          signOut();
          navigate({ to: "/login" });
        }
      })
      .catch(() => navigate({ to: "/login" }));
  }, [navigate]);

  function handleSair() {
    signOut();
    navigate({ to: "/login" });
  }

  if (!user || !content) return null;
  const { emails, documentos, lixeira } = content;

  return (
    <PortalContext.Provider value={content}>
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top gold strip */}
      <div className="h-1.5 bg-gold" />

      {/* Header */}
      <header className="bg-header text-header-foreground">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
          <Brasao className="w-10 h-10 object-contain shrink-0" />
          <div className="min-w-0 flex-1">
            <h1 className="text-sm sm:text-base font-semibold truncate">
              Portal do Servidor
            </h1>
            <p className="text-[11px] sm:text-xs text-header-foreground/70 truncate">
              Prefeitura Municipal de Nova Aurora
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-sm">
            <div className="text-right leading-tight">
              <div className="font-medium">{user.nome}</div>
              <div className="text-[11px] text-header-foreground/70">
                Matrícula {user.matricula}
              </div>
            </div>
            <button
              onClick={handleSair}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-md bg-header-foreground/10 hover:bg-header-foreground/20 text-sm transition-colors"
            >
              <LogOut className="w-4 h-4" /> Sair
            </button>
          </div>

          <button
            onClick={() => setMenuAberto((v) => !v)}
            className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-md bg-header-foreground/10 hover:bg-header-foreground/20"
            aria-label="Menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>

        {menuAberto && (
          <div className="sm:hidden border-t border-header-foreground/15 px-4 py-3">
            <div className="text-sm font-medium">{user.nome}</div>
            <div className="text-xs text-header-foreground/70 mb-3">
              Matrícula {user.matricula}
            </div>
            <button
              onClick={handleSair}
              className="w-full inline-flex items-center justify-center gap-2 h-10 rounded-md bg-header-foreground/10 hover:bg-header-foreground/20 text-sm"
            >
              <LogOut className="w-4 h-4" /> Sair do portal
            </button>
          </div>
        )}
      </header>

      {/* Tabs — desktop */}
      <nav className="hidden sm:block bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-4 flex gap-1">
          <TabButton aba="emails" current={aba} onClick={setAba} icon={<Mail className="w-4 h-4" />} label="Emails" count={emails.filter((e) => !e.lido).length} />
          <TabButton aba="documentos" current={aba} onClick={setAba} icon={<FileText className="w-4 h-4" />} label="Documentos digitalizados" count={documentos.length} />
          <TabButton aba="lixeira" current={aba} onClick={setAba} icon={<Trash2 className="w-4 h-4" />} label="Lixeira" count={lixeira.length} />
        </div>
      </nav>

      {/* Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-4 sm:py-6 pb-24 sm:pb-6">
        <SearchBar aba={aba} />
        {aba === "emails" && <EmailsView />}
        {aba === "documentos" && <DocumentosView />}
        {aba === "lixeira" && <LixeiraView />}
      </main>

      {/* Bottom nav — mobile */}
      <nav className="sm:hidden fixed bottom-0 inset-x-0 bg-card border-t border-border shadow-[0_-2px_8px_rgba(0,0,0,0.04)]">
        <div className="grid grid-cols-3">
          <BottomTab aba="emails" current={aba} onClick={setAba} icon={<Mail className="w-5 h-5" />} label="Emails" />
          <BottomTab aba="documentos" current={aba} onClick={setAba} icon={<FileText className="w-5 h-5" />} label="Digitalizados" />
          <BottomTab aba="lixeira" current={aba} onClick={setAba} icon={<Trash2 className="w-5 h-5" />} label="Lixeira" />
        </div>
      </nav>
    </div>
    </PortalContext.Provider>
  );
}

function TabButton({
  aba,
  current,
  onClick,
  icon,
  label,
  count,
}: {
  aba: Aba;
  current: Aba;
  onClick: (a: Aba) => void;
  icon: React.ReactNode;
  label: string;
  count?: number;
}) {
  const active = aba === current;
  return (
    <button
      onClick={() => onClick(aba)}
      className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
        active
          ? "border-gold text-foreground"
          : "border-transparent text-muted-foreground hover:text-foreground"
      }`}
    >
      {icon}
      <span>{label}</span>
      {typeof count === "number" && count > 0 && (
        <span className="ml-1 text-[11px] font-semibold bg-primary text-primary-foreground rounded-full px-1.5 py-0.5">
          {count}
        </span>
      )}
    </button>
  );
}

function BottomTab({
  aba,
  current,
  onClick,
  icon,
  label,
}: {
  aba: Aba;
  current: Aba;
  onClick: (a: Aba) => void;
  icon: React.ReactNode;
  label: string;
}) {
  const active = aba === current;
  return (
    <button
      onClick={() => onClick(aba)}
      className={`flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium transition-colors ${
        active ? "text-primary" : "text-muted-foreground"
      }`}
    >
      <div className={`${active ? "text-primary" : ""}`}>{icon}</div>
      <span>{label}</span>
      <div className={`h-0.5 w-8 rounded-full ${active ? "bg-gold" : "bg-transparent"}`} />
    </button>
  );
}

function SearchBar({ aba }: { aba: Aba }) {
  const placeholder =
    aba === "emails"
      ? "Buscar emails, remetentes, assuntos..."
      : aba === "documentos"
        ? "Buscar documentos, decretos, ofícios..."
        : "Buscar na lixeira...";
  return (
    <div className="mb-4">
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          placeholder={placeholder}
          className="w-full h-11 pl-9 pr-3 rounded-md border border-input bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>
    </div>
  );
}

function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-3 flex items-end justify-between gap-3">
      <div className="min-w-0">
        <h2 className="text-base sm:text-lg font-semibold text-foreground truncate">{title}</h2>
        {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
      </div>
    </div>
  );
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="text-center py-12 text-sm text-muted-foreground border border-dashed border-border rounded-md bg-card">
      {label}
    </div>
  );
}

function DemoNote() {
  return (
    <p className="mt-4 text-[11px] text-muted-foreground text-center">
      Ambiente de demonstração — conteúdo fictício.
    </p>
  );
}

function EmailsView() {
  const { emails } = usePortal();
  const [aberto, setAberto] = useState<Email | null>(null);

  if (aberto) {
    return <EmailLeitura email={aberto} onVoltar={() => setAberto(null)} />;
  }

  return (
    <section>
      <SectionTitle title="Caixa de entrada" subtitle={`${emails.length} mensagens`} />
      {emails.length === 0 ? (
        <EmptyState label="Nenhuma mensagem na caixa de entrada." />
      ) : (
        <ul className="bg-card border border-border rounded-md divide-y divide-border overflow-hidden">
          {emails.map((e) => (
            <li key={e.id}>
              <button
                onClick={() => setAberto(e)}
                className="w-full text-left px-4 py-3 hover:bg-accent/50 transition-colors flex gap-3"
              >
                <div className="shrink-0 mt-1">
                  <div
                    className={`w-2 h-2 rounded-full ${e.lido ? "bg-transparent border border-muted-foreground/40" : "bg-gold"}`}
                    aria-hidden
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className={`text-sm truncate ${e.lido ? "text-muted-foreground" : "font-semibold text-foreground"}`}>
                      {e.remetente}
                    </p>
                    <span className="text-[11px] text-muted-foreground shrink-0">{e.data}</span>
                  </div>
                  <p className={`text-sm truncate ${e.lido ? "text-muted-foreground" : "text-foreground"}`}>
                    {e.assunto}
                  </p>
                  <p className="text-xs text-muted-foreground truncate mt-0.5">{e.preview}</p>
                  <span className="inline-block mt-1.5 text-[10px] uppercase tracking-wide bg-secondary text-secondary-foreground rounded px-1.5 py-0.5">
                    {e.setor}
                  </span>
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function EmailLeitura({ email, onVoltar }: { email: Email; onVoltar: () => void }) {
  return (
    <section>
      <button
        onClick={onVoltar}
        className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline mb-3"
      >
        <ArrowLeft className="w-4 h-4" /> Voltar
      </button>

      <article className="bg-card border border-border rounded-md overflow-hidden">
        <header className="px-4 py-3 border-b border-border">
          <h2 className="text-base font-semibold text-foreground">{email.assunto}</h2>
          <p className="text-xs text-muted-foreground mt-1 break-all">
            De: {email.remetente} &lt;{email.emailRemetente}&gt;
          </p>
          <p className="text-xs text-muted-foreground">{email.data}</p>
        </header>
        <div className="px-4 py-4 space-y-3">
          {email.corpo.map((p, i) => (
            <p key={i} className="text-sm text-foreground whitespace-pre-line leading-relaxed">
              {p}
            </p>
          ))}
        </div>
      </article>
      <DemoNote />
    </section>
  );
}

function DocumentosView() {
  const { documentos } = usePortal();
  const [aberto, setAberto] = useState<Documento | null>(null);

  if (aberto) {
    return <DocumentoLeitura doc={aberto} onVoltar={() => setAberto(null)} />;
  }

  return (
    <section>
      <SectionTitle
        title="Documentos digitalizados"
        subtitle={`${documentos.length} arquivos · acervo digitalizado`}
      />
      {documentos.length === 0 ? (
        <EmptyState label="Nenhum documento digitalizado." />
      ) : (
        <ul className="bg-card border border-border rounded-md divide-y divide-border overflow-hidden">
          {documentos.map((d) => (
            <li key={d.id}>
              <button
                onClick={() => setAberto(d)}
                className="w-full text-left px-4 py-3 hover:bg-accent/50 transition-colors flex gap-3 items-start"
              >
                <div className="shrink-0 w-10 h-10 rounded-md bg-secondary text-secondary-foreground grid place-items-center">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-foreground truncate">{d.titulo}</p>
                  <p className="text-xs text-muted-foreground truncate">
                    Digitalizado por {d.autor} · {d.data}
                  </p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="text-[10px] uppercase tracking-wide bg-primary/10 text-primary rounded px-1.5 py-0.5">
                      {d.tipo}
                    </span>
                    <span className="text-[11px] text-muted-foreground">{d.tamanho}</span>
                  </div>
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function DocumentoLeitura({ doc, onVoltar }: { doc: Documento; onVoltar: () => void }) {
  return (
    <section>
      <button
        onClick={onVoltar}
        className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline mb-3"
      >
        <ArrowLeft className="w-4 h-4" /> Voltar
      </button>

      <article className="bg-card border border-border rounded-md overflow-hidden">
        <header className="px-4 py-3 border-b border-border">
          <h2 className="text-base font-semibold text-foreground">{doc.titulo}</h2>
          <p className="text-xs text-muted-foreground mt-1">
            {doc.tipo} · digitalizado por {doc.autor} em {doc.data}
          </p>
        </header>

        {doc.formato === "pdf" && doc.arquivoUrl ? (
          <div className="p-3">
            <iframe
              src={doc.arquivoUrl}
              title={doc.titulo}
              className="w-full h-[70vh] rounded border border-border bg-muted"
            />
            <a
              href={doc.arquivoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-3 text-sm text-primary hover:underline"
            >
              Abrir digitalização em nova aba
            </a>
          </div>
        ) : (
          <div className="px-4 py-5">
            <div className="border border-border rounded-md bg-background px-4 py-5">
              <div className="flex flex-col items-center text-center border-b border-border pb-4 mb-4">
                <Brasao className="w-16 h-16 object-contain" />
                <p className="mt-2 text-[11px] uppercase tracking-widest text-muted-foreground">
                  Arquivo Municipal de Nova Aurora
                </p>
              </div>
              <div className="space-y-3">
                {doc.corpo?.map((p, i) => (
                  <p
                    key={i}
                    className={`text-sm whitespace-pre-line leading-relaxed ${i === 0 ? "font-semibold text-foreground text-center" : "text-foreground"}`}
                  >
                    {p}
                  </p>
                ))}
              </div>
              <p className="mt-6 pt-3 border-t border-border text-[10px] text-muted-foreground text-center uppercase tracking-wide">
                Documento digitalizado pertencente ao acervo físico do Arquivo Municipal de Nova
                Aurora. Uso restrito a fins administrativos e de pesquisa histórica.
              </p>
            </div>
          </div>
        )}
      </article>
      <DemoNote />
    </section>
  );
}

function LixeiraView() {
  const { lixeira } = usePortal();
  const [aberto, setAberto] = useState<Email | null>(null);

  if (aberto) {
    return <EmailLeitura email={aberto} onVoltar={() => setAberto(null)} />;
  }

  return (
    <section>
      <SectionTitle
        title="Lixeira"
      />
      {lixeira.length === 0 ? (
        <EmptyState label="A lixeira está vazia." />
      ) : (
        <ul className="bg-card border border-border rounded-md divide-y divide-border overflow-hidden">
          {lixeira.map((i) => (
            <li key={i.id} className="flex gap-3 items-start px-4 py-3">
              <button
                onClick={() => setAberto(i.email)}
                className="flex gap-3 items-start text-left min-w-0 flex-1"
              >
                <div className="shrink-0 w-10 h-10 rounded-md bg-secondary text-secondary-foreground grid place-items-center">
                  <Trash2 className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-foreground truncate">
                    {i.email.assunto}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {i.email.remetente} · excluído em {i.excluidoEm}
                  </p>
                </div>
              </button>
              <button className="text-xs text-primary hover:underline shrink-0 mt-1">
                Restaurar
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

