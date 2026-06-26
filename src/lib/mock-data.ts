export type Email = {
  id: string;
  remetente: string;
  setor: string;
  assunto: string;
  preview: string;
  data: string;
  lido: boolean;
};

export type Documento = {
  id: string;
  titulo: string;
  tipo: string;
  autor: string;
  data: string;
  tamanho: string;
};

export type ItemLixeira = {
  id: string;
  titulo: string;
  origem: "Emails" | "Documentos";
  excluidoEm: string;
};

export const emails: Email[] = [
  {
    id: "e1",
    remetente: "Gabinete do Prefeito",
    setor: "Gabinete",
    assunto: "Reunião extraordinária — pauta de segunda-feira",
    preview: "Prezados servidores, convocamos para reunião extraordinária...",
    data: "Hoje, 09:12",
    lido: false,
  },
  {
    id: "e2",
    remetente: "Secretaria de Educação",
    setor: "Educação",
    assunto: "Calendário escolar 2026 — versão consolidada",
    preview: "Segue em anexo a versão consolidada do calendário escolar...",
    data: "Hoje, 08:40",
    lido: false,
  },
  {
    id: "e3",
    remetente: "Recursos Humanos",
    setor: "RH",
    assunto: "Atualização cadastral obrigatória",
    preview: "Todos os servidores devem atualizar seus dados até o dia 30...",
    data: "Ontem",
    lido: true,
  },
  {
    id: "e4",
    remetente: "Secretaria de Obras",
    setor: "Obras",
    assunto: "Relatório de andamento — pavimentação Bairro Centro",
    preview: "Relatório semanal de execução das obras de pavimentação...",
    data: "Ontem",
    lido: true,
  },
  {
    id: "e5",
    remetente: "Controladoria Geral",
    setor: "Controladoria",
    assunto: "Prestação de contas — 2º trimestre",
    preview: "Solicitamos o envio da prestação de contas referente...",
    data: "23/06",
    lido: true,
  },
];

export const documentos: Documento[] = [
  {
    id: "d1",
    titulo: "Decreto nº 142/2026 — Reestruturação Administrativa",
    tipo: "Decreto",
    autor: "Gabinete do Prefeito",
    data: "24/06/2026",
    tamanho: "320 KB",
  },
  {
    id: "d2",
    titulo: "Ofício Circular nº 08 — Recesso Junino",
    tipo: "Ofício",
    autor: "Secretaria de Administração",
    data: "20/06/2026",
    tamanho: "112 KB",
  },
  {
    id: "d3",
    titulo: "Memorando 33/2026 — Aquisição de Materiais",
    tipo: "Memorando",
    autor: "Secretaria de Obras",
    data: "18/06/2026",
    tamanho: "84 KB",
  },
  {
    id: "d4",
    titulo: "Portaria nº 57/2026 — Designação de Comissão",
    tipo: "Portaria",
    autor: "Recursos Humanos",
    data: "15/06/2026",
    tamanho: "96 KB",
  },
];

export const lixeira: ItemLixeira[] = [
  {
    id: "l1",
    titulo: "Convite — Confraternização de junho",
    origem: "Emails",
    excluidoEm: "22/06/2026",
  },
  {
    id: "l2",
    titulo: "Rascunho — Ofício resposta nº 12",
    origem: "Documentos",
    excluidoEm: "19/06/2026",
  },
];
