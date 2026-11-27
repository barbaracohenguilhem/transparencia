export interface BudgetFunctionTranslation {
  code: string;
  plainTitle: string;
  everydayMeaning: string;
  emoji: string;
  colorClass: string;
}

export const SICONFI_FUNCTION_MAP: Record<string, BudgetFunctionTranslation> = {
  "10": {
    code: "10",
    plainTitle: "Saúde (Hospitais, Postos e Remédios)",
    everydayMeaning: "Postos de saúde (UBS), UPAs, hospitais públicos, vacinas, SAMU e compra de remédios gratuitos.",
    emoji: "🏥",
    colorClass: "bg-emerald-600",
  },
  "12": {
    code: "12",
    plainTitle: "Educação (Creches, Escolas e Merenda)",
    everydayMeaning: "Creches, escolas públicas, salários de professores, transporte escolar, livros e merenda.",
    emoji: "🏫",
    colorClass: "bg-blue-600",
  },
  "06": {
    code: "06",
    plainTitle: "Segurança Pública e Defesa Civil",
    everydayMeaning: "Policiamento, guarda municipal/estadual, bombeiros, câmeras de monitoramento e defesa civil.",
    emoji: "🛡️",
    colorClass: "bg-slate-700",
  },
  "08": {
    code: "08",
    plainTitle: "Assistência Social (Apoio a Famílias)",
    everydayMeaning: "CRAS, abrigos, auxílio a famílias em vulnerabilidade, idosos e pessoas em situação de rua.",
    emoji: "🤝",
    colorClass: "bg-amber-600",
  },
  "15": {
    code: "15",
    plainTitle: "Cuidado com a Cidade (Ruas, Lixo e Luz)",
    everydayMeaning: "Asfalto, iluminação pública, coleta de lixo, limpeza urbana, praças e manutenção de ruas.",
    emoji: "🏙️",
    colorClass: "bg-teal-600",
  },
  "26": {
    code: "26",
    plainTitle: "Transporte e Mobilidade",
    everydayMeaning: "Ônibus, subsídio à tarifa, metrô/trens, ciclovias, estradas e organização do trânsito.",
    emoji: "🚌",
    colorClass: "bg-indigo-600",
  },
  "09": {
    code: "09",
    plainTitle: "Previdência (Aposentadorias de Servidores)",
    everydayMeaning: "Pagamento de aposentadorias e pensões de professores, médicos e demais servidores públicos aposentados.",
    emoji: "👵",
    colorClass: "bg-stone-600",
  },
  "16": {
    code: "16",
    plainTitle: "Moradia e Habitação",
    everydayMeaning: "Construção de casas populares, regularização fundiária e programas de aluguel social.",
    emoji: "🏠",
    colorClass: "bg-orange-600",
  },
  "17": {
    code: "17",
    plainTitle: "Água, Esgoto e Saneamento",
    everydayMeaning: "Rede de esgoto, drenagem contra enchentes e abastecimento de água tratada.",
    emoji: "💧",
    colorClass: "bg-cyan-600",
  },
  "04": {
    code: "04",
    plainTitle: "Administração do Governo",
    everydayMeaning: "Contas básicas de funcionamento da prefeitura/estado, tecnologia, arrecadação e gestão interna.",
    emoji: "🏛️",
    colorClass: "bg-zinc-600",
  },
  "13": {
    code: "13",
    plainTitle: "Cultura (Bibliotecas, Museus e Eventos)",
    everydayMeaning: "Bibliotecas públicas, centros culturais, museus, teatros e preservação do patrimônio.",
    emoji: "🎭",
    colorClass: "bg-purple-600",
  },
  "27": {
    code: "27",
    plainTitle: "Esporte e Lazer",
    everydayMeaning: "Parques esportivos, quadras nos bairros, escolinhas de esportes e programas de lazer.",
    emoji: "⚽",
    colorClass: "bg-lime-600",
  },
  "18": {
    code: "18",
    plainTitle: "Meio Ambiente e Parques",
    everydayMeaning: "Preservação de parques, áreas verdes, arborização, controle de poluição e proteção ambiental.",
    emoji: "🌳",
    colorClass: "bg-green-700",
  },
  "01": {
    code: "01",
    plainTitle: "Poder Legislativo (Vereadores / Deputados)",
    everydayMeaning: "Funcionamento da Câmara Municipal ou Assembleia Legislativa e dos Tribunais de Contas.",
    emoji: "📜",
    colorClass: "bg-neutral-600",
  },
  "02": {
    code: "02",
    plainTitle: "Justiça (Judiciário)",
    everydayMeaning: "Funcionamento dos tribunais, fóruns e defesa do interesse público em processos judiciais.",
    emoji: "⚖️",
    colorClass: "bg-sky-700",
  },
  "03": {
    code: "03",
    plainTitle: "Essencial à Justiça (MP / Defensoria)",
    everydayMeaning: "Ministério Público, Defensoria Pública e Procuradoria que defendem o cidadão e o patrimônio público.",
    emoji: "⚖️",
    colorClass: "bg-sky-600",
  },
  "28": {
    code: "28",
    plainTitle: "Dívidas e Encargos Especiais",
    everydayMeaning: "Pagamento de parcelas de dívidas públicas, precatórios judiciais e transferências obrigatórias.",
    emoji: "🧾",
    colorClass: "bg-rose-700",
  },
  "11": {
    code: "11",
    plainTitle: "Trabalho e Emprego",
    everydayMeaning: "Cursos de capacitação, apoio ao trabalhador, agências de emprego (SINE) e geração de renda.",
    emoji: "💼",
    colorClass: "bg-amber-700",
  },
  "14": {
    code: "14",
    plainTitle: "Direitos da Cidadania",
    everydayMeaning: "Proteção ao consumidor (Procon), direitos humanos, igualdade racial e apoio a pessoas com deficiência.",
    emoji: "✊",
    colorClass: "bg-emerald-700",
  },
  "20": {
    code: "20",
    plainTitle: "Agricultura e Abastecimento",
    everydayMeaning: "Apoio à agricultura familiar, feiras livres, estradas rurais e segurança alimentar.",
    emoji: "🌾",
    colorClass: "bg-lime-700",
  },
  "23": {
    code: "23",
    plainTitle: "Comércio, Turismo e Serviços",
    everydayMeaning: "Fomento ao comércio local, feiras, turismo e apoio a pequenos empreendedores.",
    emoji: "🏪",
    colorClass: "bg-yellow-700",
  },
};

export function translateBudgetFunction(code: string, originalName: string): BudgetFunctionTranslation {
  const found = SICONFI_FUNCTION_MAP[code];
  if (found) return found;
  const cleanName = originalName.replace(/^\d{2}\s*-\s*/, "").trim();
  return {
    code,
    plainTitle: cleanName || originalName,
    everydayMeaning: `Gastos públicos registrados na área oficial de "${cleanName || originalName}".`,
    emoji: "📊",
    colorClass: "bg-slate-600",
  };
}
