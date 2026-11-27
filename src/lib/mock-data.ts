// AMBIENTE DE DEMONSTRAÇÃO — todos os dados abaixo são fictícios.
//
// ⚠️ SOMENTE SERVIDOR: este arquivo só pode ser importado (valores) por
// src/lib/portal-api.ts. Componentes podem importar apenas os TIPOS
// (import type). Senão o login e as pistas voltam a ficar visíveis no navegador.
// Os PDFs ficam em public/m/<pasta-secreta>/ — o endereço só é revelado após o login.

// Login do jogo (conferido no servidor).
export const CREDENCIAIS = { matricula: "337799", senha: "adri1996" };

export type Email = {
  id: string;
  remetente: string;
  emailRemetente: string;
  setor: string;
  assunto: string;
  preview: string;
  corpo: string[];
  data: string; // exibição
  dataISO: string; // ordenação
  lido: boolean;
};

export type Documento = {
  id: string;
  titulo: string;
  tipo: string;
  autor: string; // quem digitalizou/adicionou
  data: string;
  dataISO: string;
  tamanho: string;
  formato: "pdf" | "texto";
  arquivoUrl?: string;
  corpo?: string[];
};

export type ItemLixeira = {
  id: string;
  origem: "Emails" | "Documentos";
  excluidoEm: string;
  email: Email;
};

export const emails: Email[] = [
  {
    id: "e1",
    remetente: "Secretaria de Administração",
    emailRemetente: "administracao@novaaurora.mg.gov.br",
    setor: "Administração",
    assunto: "Comunicado de teste — verificação do Portal do Servidor",
    preview:
      "Este é um comunicado de teste enviado para validar o funcionamento da caixa de entrada...",
    corpo: [
      "Prezado(a) servidor(a),",
      "Este é um comunicado de teste enviado para validar o funcionamento da caixa de entrada do Portal do Servidor.",
      "Nenhuma providência é necessária. Caso você esteja lendo esta mensagem, a abertura de e-mails está operando normalmente.",
      "Atenciosamente,\nSecretaria Municipal de Administração",
    ],
    data: "02/04/2025, 09:14",
    dataISO: "2025-04-02T09:14:00",
    lido: false,
  },
];

export const documentos: Documento[] = [
  {
    id: "d1",
    titulo: "Laudo de Avaliação Imobiliária",
    tipo: "Laudo",
    autor: "Adriana",
    data: "12/03/2025",
    dataISO: "2025-03-12",
    tamanho: "259 KB",
    formato: "pdf",
    arquivoUrl: "/m/9337355fe4bab4b1a597d4c4/laudo-avaliacao-imobiliaria.pdf",
  },
  {
    id: "d2",
    titulo: "Contrato — Arquivo Municipal",
    tipo: "Contrato",
    autor: "Adriana",
    data: "19/03/2025",
    dataISO: "2025-03-19",
    tamanho: "488 KB",
    formato: "pdf",
    arquivoUrl: "/m/9337355fe4bab4b1a597d4c4/contrato-027-2021.pdf",
  },
  {
    id: "d3",
    titulo: "Arquivo Avulso 1 — Contrato nº 027/2021 (Serviços Gráficos)",
    tipo: "Contrato",
    autor: "Adriana",
    data: "27/03/2025",
    dataISO: "2025-03-27",
    tamanho: "96 KB",
    formato: "texto",
    corpo: [
      "CONTRATO Nº 027/2021 — CONTRATAÇÃO DE SERVIÇOS GRÁFICOS",
      "PREFEITURA MUNICIPAL DE NOVA AURORA",
      "CONTRATANTE:\nPREFEITURA MUNICIPAL DE NOVA AURORA, pessoa jurídica de direito público interno, inscrita no CNPJ sob nº 12.345.678/0001-90, com sede à Praça Central, nº 101, Centro, Nova Aurora/MG, neste ato representada por seu Prefeito Municipal, Sr. Eduardo Pereira Silva, doravante denominada simplesmente CONTRATANTE.",
      "OBJETO:\nContratação de empresa especializada na prestação de serviços gráficos, incluindo impressão de materiais administrativos, folders, cartazes, informativos, envelopes e demais demandas dos setores da Prefeitura Municipal de Nova Aurora.",
      "EMPRESAS PARTICIPANTES:\nGráfica Nova Aurora Ltda. — CNPJ 21.456.789/0001-12\nImpressão Rápida Soluções Gráficas — CNPJ 32.567.891/0001-23\nGráfica Barreto Ltda. — CNPJ 45.678.912/0001-34",
      "RESULTADO:\nApós análise das propostas e documentação, a empresa GRÁFICA BARRETO LTDA. foi declarada vencedora, tendo apresentado o menor preço global, no valor total de R$ 48.750,00 (quarenta e oito mil, setecentos e cinquenta reais).",
      "DELIBERAÇÃO FINAL:\nDiante da regularidade dos documentos apresentados pela empresa vencedora, bem como do atendimento aos critérios do edital, a Comissão Permanente de Licitação homologa o resultado em favor da Gráfica Barreto Ltda.",
      "Nova Aurora, 22 de janeiro de 2021.",
    ],
  },
  {
    id: "d4",
    titulo: "Arquivo Avulso 2 — Ofício nº 112/2020 (Gabinete do Prefeito)",
    tipo: "Ofício",
    autor: "Adriana",
    data: "04/04/2025",
    dataISO: "2025-04-04",
    tamanho: "88 KB",
    formato: "texto",
    corpo: [
      "OFÍCIO Nº 112/2020 — GABINETE DO PREFEITO",
      "PREFEITURA MUNICIPAL DE NOVA AURORA",
      "Nova Aurora, 14 de setembro de 2020",
      "Ao Sr.\nArnaldo Silva\nVereador — Câmara Municipal de Nova Aurora",
      "Assunto: Conduta em processos administrativos",
      "Sr. Arnaldo,",
      "Estamos encaminhando este ofício para registrar uma preocupação que já se tornou recorrente nos setores internos da Prefeitura.",
      "Chegaram até este gabinete relatos de que Vossa Senhoria tem, com frequência, feito pressão sobre servidores, solicitando favorecimento a empresas e prestadores de serviços com os quais mantém relações pessoais.",
      "Deixamos claro que esse tipo de interferência não condiz com as boas práticas da administração pública e pode gerar interpretações bastante negativas, tanto para este governo quanto para a própria Câmara.",
      "A Prefeitura não compactua com qualquer tipo de indicação informal ou favorecimento em processos administrativos, especialmente nos setores de compras, licitações e contratos.",
      "Por isso, solicitamos que Vossa Senhoria se abstenha de qualquer abordagem desse tipo junto aos servidores municipais, para que possamos manter a transparência e a integridade dos processos.",
      "Este é um comunicado direto, que fica registrado, e esperamos não precisar voltar a tratar desse assunto.",
      "Atenciosamente,",
      "Eduardo Pereira Silva\nPrefeito Municipal de Nova Aurora",
    ],
  },
];

export const lixeira: ItemLixeira[] = [
  {
    id: "l1",
    origem: "Emails",
    excluidoEm: "08/04/2025",
    email: {
      id: "lx-e1",
      remetente: "anonimo@gmail.com",
      emailRemetente: "anonimo@gmail.com",
      setor: "Externo",
      assunto: "Dê um jeito nisso",
      preview: "Ela está me cobrando que isso seja resolvido, faça seu trabalho rápido!",
      corpo: ["Ela está me cobrando que isso seja resolvido, faça seu trabalho rápido!"],
      data: "05/04/2025, 18:47",
      dataISO: "2025-04-05T18:47:00",
      lido: true,
    },
  },
];
