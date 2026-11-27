export interface LaiTemplate {
  id: string;
  emoji: string;
  title: string;
  shortDesc: string;
  defaultScope: "municipal" | "estadual" | "federal";
  placeholderDetail: string;
  buildRequestBody: (params: {
    detail: string;
    locationLabel: string;
    period: string;
  }) => string;
}

export const LAI_TEMPLATES: LaiTemplate[] = [
  {
    id: "saude-remedio",
    emoji: "💊",
    title: "Falta de remédio, médico ou fila no SUS",
    shortDesc: "Peça informações sobre estoque de medicamentos, escala de médicos ou fila de exames.",
    defaultScope: "municipal",
    placeholderDetail: "Ex: Falta do remédio Losartana 50mg na UBS do bairro Vila Mariana",
    buildRequestBody: ({ detail, locationLabel, period }) =>
      `Solicito informações claras e objetivas sobre a situação de atendimento e abastecimento na rede pública de saúde referente a: ${
        detail || "[descreva o posto de saúde, remédio ou exame]"
      }, em ${locationLabel} (${period}). Em especial, requeiro: (1) a situação atual do estoque ou da fila de espera; (2) a previsão oficial de regularização ou compra/contratação; e (3) qual canal direto o cidadão deve utilizar para acompanhar o atendimento.`,
  },
  {
    id: "obra-contrato",
    emoji: "🏗️",
    title: "Quanto custou uma obra ou contrato público",
    shortDesc: "Exija o valor total, empresa contratada, prazo de entrega e aditivos de qualquer obra.",
    defaultScope: "municipal",
    placeholderDetail: "Ex: Reforma da praça central / pavimentação da Avenida X",
    buildRequestBody: ({ detail, locationLabel, period }) =>
      `Solicito acesso aos dados completos referentes à obra, serviço ou contrato público relacionado a: ${
        detail || "[descreva a obra, endereço ou contrato]"
      }, em ${locationLabel} (${period}). Requeiro, em formato aberto e de fácil leitura: (1) número do processo licitatório ou dispensa e cópia do contrato; (2) nome e CNPJ da empresa contratada; (3) valor inicial, eventuais aditivos e valores efetivamente pagos até o momento; e (4) data prevista para conclusão.`,
  },
  {
    id: "creche-escola",
    emoji: "🏫",
    title: "Fila de creche ou escola pública",
    shortDesc: "Descubra o número de vagas, critérios da fila e previsão de atendimento no seu bairro.",
    defaultScope: "municipal",
    placeholderDetail: "Ex: Fila de vagas em creche para crianças de 1 a 3 anos no bairro X",
    buildRequestBody: ({ detail, locationLabel, period }) =>
      `Solicito informações atualizadas sobre a oferta de vagas e a fila de espera na rede pública de ensino referente a: ${
        detail || "[descreva a escola, creche ou região]"
      }, em ${locationLabel} (${period}). Requeiro: (1) quantas crianças aguardam vaga na região; (2) quais critérios objetivos definem a ordem de chamada; e (3) qual a previsão de abertura de novas vagas ou convênios.`,
  },
  {
    id: "rua-zeladoria",
    emoji: "💡",
    title: "Buraco, iluminação, lixo ou enchente no bairro",
    shortDesc: "Cobre cronograma oficial de manutenção e contratos de zeladoria urbana.",
    defaultScope: "municipal",
    placeholderDetail: "Ex: Três postes apagados na Rua das Flores há mais de 30 dias",
    buildRequestBody: ({ detail, locationLabel, period }) =>
      `Solicito informações sobre a programação de manutenção e o atendimento à demanda urbana referente a: ${
        detail || "[descreva a rua, bairro e problema]"
      }, em ${locationLabel} (${period}). Requeiro: (1) se há ordem de serviço ou contrato vigente responsável por esse reparo; (2) qual o prazo previsto para execução; e (3) o número de protocolo administrativo para acompanhamento.`,
  },
  {
    id: "transporte",
    emoji: "🚌",
    title: "Transporte público, tarifa ou frota de ônibus",
    shortDesc: "Peça dados sobre horários, frota em operação, subsídios e contratos de concessão.",
    defaultScope: "municipal",
    placeholderDetail: "Ex: Redução de ônibus na linha 502 nos horários de pico",
    buildRequestBody: ({ detail, locationLabel, period }) =>
      `Solicito dados públicos referentes à prestação do serviço de transporte coletivo relacionado a: ${
        detail || "[descreva a linha, terminal ou serviço]"
      }, em ${locationLabel} (${period}). Requeiro: (1) a frota contratada versus a frota efetivamente em operação; (2) o registro de fiscalizações ou multas aplicadas à operadora no período; e (3) eventuais medidas previstas para melhoria da regularidade.`,
  },
  {
    id: "livre",
    emoji: "📄",
    title: "Outro pedido de informação (Livre)",
    shortDesc: "Escreva com suas próprias palavras e nós transformamos em pedido formal com base na lei.",
    defaultScope: "federal",
    placeholderDetail: "Ex: Quero saber quantas bolsas ou programas de apoio existem para...",
    buildRequestBody: ({ detail, locationLabel, period }) =>
      `Solicito acesso às seguintes informações públicas, referentes a ${locationLabel} (${period}): ${
        detail || "[escreva aqui, com suas palavras, a informação ou documento que você deseja obter]"
      }.`,
  },
];

export function generateFormalLaiDocument(params: {
  templateId: string;
  scope: "municipal" | "estadual" | "federal";
  cityName: string;
  stateName: string;
  uf: string;
  detail: string;
  period: string;
  keepIdentityProtected: boolean;
}): {
  recipient: string;
  subject: string;
  fullText: string;
} {
  const template = LAI_TEMPLATES.find((t) => t.id === params.templateId) ?? LAI_TEMPLATES[0];

  const recipient =
    params.scope === "municipal"
      ? `À Ouvidoria / Serviço de Informação ao Cidadão (e-SIC) da Prefeitura Municipal de ${params.cityName} - ${params.uf}`
      : params.scope === "estadual"
      ? `À Ouvidoria-Geral / Serviço de Informação ao Cidadão (e-SIC) do Governo do Estado de ${params.stateName} (${params.uf})`
      : `À Ouvidoria / Serviço de Informação ao Cidadão (Fala.BR) do Órgão Federal Competente (União)`;

  const locationLabel =
    params.scope === "municipal"
      ? `${params.cityName}/${params.uf}`
      : params.scope === "estadual"
      ? `Estado de ${params.stateName} (${params.uf})`
      : `âmbito federal (cidadão residente em ${params.cityName}/${params.uf})`;

  const body = template.buildRequestBody({
    detail: params.detail.trim(),
    locationLabel,
    period: params.period.trim() || "últimos 12 meses",
  });

  const today = new Date().toLocaleDateString("pt-BR");

  const privacyClause = params.keepIdentityProtected
    ? "\nRequeiro, ainda, a preservação de meus dados pessoais e sigilo de identidade nos termos do art. 10, § 7º, da Lei nº 13.460/2017 e da Lei Geral de Proteção de Dados (Lei nº 13.709/2018).\n"
    : "";

  const fullText = `${recipient}

ASSUNTO: Pedido de Acesso à Informação — ${template.title}

Prezado(a) responsável,

Com fundamento no art. 5º, inciso XXXIII, e no art. 37, caput, da Constituição Federal de 1988, bem como na Lei de Acesso à Informação (Lei nº 12.527/2011, arts. 10 e 11) e na Lei do Governo Digital (Lei nº 14.129/2021, princípio da linguagem simples), venho apresentar o seguinte pedido:

${body}

Solicito que a resposta seja encaminhada em linguagem clara, objetiva e acessível, preferencialmente em meio digital, dentro do prazo legal de 20 (vinte) dias previsto no art. 11, § 1º, da Lei nº 12.527/2011 (prorrogável por mais 10 dias apenas mediante justificativa expressa).

Caso este órgão não detenha a informação solicitada, requeiro a indicação expressa do órgão ou entidade competente ou o encaminhamento direto do pedido, conforme determina o art. 11, § 1º, inciso III, da Lei nº 12.527/2011.
${privacyClause}
Atenciosamente,
Cidadão(ã) requerente
${params.cityName} - ${params.uf}, ${today}

[Documento gerado gratuitamente pelo aplicativo Cidadão Claro — Transparência em Português Simples]`;

  return {
    recipient,
    subject: `Pedido LAI: ${template.title} (${locationLabel})`,
    fullText,
  };
}
