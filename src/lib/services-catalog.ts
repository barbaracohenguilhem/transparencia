import { StateInfo } from "./brazil";

export type ServiceSphere = "municipio" | "estado" | "federal";
export type ServiceCategory =
  | "documentos"
  | "saude"
  | "beneficios"
  | "cidade"
  | "trabalho"
  | "justica"
  | "transparencia";

export interface ServiceLink {
  label: string;
  url: string;
  officialDomain: string;
}

export interface CivicService {
  id: string;
  title: string;
  shortTitle: string;
  category: ServiceCategory;
  sphere: ServiceSphere;
  isFree: string;
  estimatedTime: string;
  keywords: string[];
  plainSummary: string;
  documentsNeeded: string[];
  steps: string[];
  scamAlert: string;
  legalBasis: string;
  getLinks: (state: StateInfo, cityName: string) => ServiceLink[];
}

export const SPHERE_META: Record<
  ServiceSphere,
  { label: string; short: string; badgeBg: string; badgeText: string }
> = {
  municipio: {
    label: "Prefeitura (Município)",
    short: "Município",
    badgeBg: "bg-[#FEF0E6]",
    badgeText: "text-[#9A3412]",
  },
  estado: {
    label: "Governo do Estado",
    short: "Estado",
    badgeBg: "bg-[#FEF6DC]",
    badgeText: "text-[#92400E]",
  },
  federal: {
    label: "Governo Federal",
    short: "União",
    badgeBg: "bg-[#E9F0FF]",
    badgeText: "text-[#1D4ED8]",
  },
};

export const CATEGORY_META: Record<ServiceCategory, { label: string }> = {
  documentos: { label: "Documentos" },
  saude: { label: "Saúde (SUS)" },
  beneficios: { label: "Benefícios" },
  cidade: { label: "Sua Rua" },
  trabalho: { label: "Trabalho e INSS" },
  justica: { label: "Direitos e Justiça" },
  transparencia: { label: "Transparência" },
};

export const CIVIC_SERVICES: CivicService[] = [
  {
    id: "rg-cin",
    title: "Tirar ou renovar o RG (Nova Carteira de Identidade Nacional)",
    shortTitle: "RG novo / 2ª via",
    category: "documentos",
    sphere: "estado",
    isFree: "1ª via gratuita em todo o Brasil",
    estimatedTime: "Agendamento online em 5 minutos",
    keywords: ["rg", "identidade", "cin", "documento", "segunda via", "2 via", "poupatempo", "perdi", "roubo"],
    plainSummary:
      "O novo RG (CIN) usa o número do seu CPF como número único e vale no Brasil inteiro. Quem emite é o governo do seu Estado — e a primeira via da nova carteira é 100% de graça.",
    documentsNeeded: [
      "CPF regularizado na Receita Federal",
      "Certidão de Nascimento (se solteiro) ou Casamento (original ou cópia autenticada)",
      "Comprovante de residência (opcional em muitos estados, mas bom levar)",
      "Boletim de Ocorrência (caso tenha sido roubado/furtado, para garantir isenção)",
    ],
    steps: [
      "Entre no portal oficial de atendimento do seu Estado (ex.: Poupatempo, SAC Digital, UAI, RJ Digital).",
      "Escolha a opção 'Carteira de Identidade Nacional (CIN)' e marque dia e horário em um posto perto de você.",
      "Compareça no dia levando a certidão original (não precisa levar foto 3x4 na maioria dos postos — eles tiram lá).",
      "Depois de emitida, a versão digital também aparece de graça no aplicativo oficial Gov.br.",
    ],
    scamAlert:
      "Atenção: nunca pague sites particulares que cobram 'taxa de agendamento do RG'. O agendamento nos portais oficiais (.gov.br) é gratuito.",
    legalBasis: "Lei nº 14.534/2023 e Decreto nº 10.977/2022 (gratuidade da 1ª via da CIN)",
    getLinks: (state) => [
      {
        label: `Agendar no ${state.servicesName}`,
        url: state.servicesUrl,
        officialDomain: new URL(state.servicesUrl).hostname,
      },
      {
        label: "Ver regras oficiais da Nova Identidade (gov.br)",
        url: "https://www.gov.br/gestao/pt-br/identidade",
        officialDomain: "gov.br",
      },
    ],
  },
  {
    id: "sus-remedios",
    title: "Pegar remédio de graça, ver exames ou consultas no SUS",
    shortTitle: "SUS e remédios",
    category: "saude",
    sphere: "municipio",
    isFree: "100% gratuito",
    estimatedTime: "Acesso imediato pelo celular ou posto",
    keywords: ["sus", "remedio", "medicamento", "posto", "ubs", "medico", "consulta", "exame", "vacina", "farmacia popular"],
    plainSummary:
      "Todo brasileiro tem direito a consultas, vacinas e remédios gratuitos pelo SUS e pela Farmácia Popular. A Prefeitura administra os postos (UBS) e UPAs da sua cidade.",
    documentsNeeded: [
      "Documento com foto e CPF (ou Cartão Nacional do SUS)",
      "Receita médica dentro da validade (para retirar remédios)",
      "Conta Gov.br (para ver histórico, vacinas e exames no celular)",
    ],
    steps: [
      "Para consulta ou vacina: vá à UBS (posto de saúde) mais perto da sua casa ou consulte a fila pelo Meu SUS Digital.",
      "Para remédios de pressão, diabetes, asma, anticoncepcionais e outros: apresente receita médica e CPF em qualquer farmácia credenciada na Farmácia Popular (é gratuito).",
      "Se faltar remédio essencial no posto, peça um comprovante de falta por escrito e registre reclamação na Ouvidoria do SUS (telefone 136) ou faça um pedido na aba 'Pedir' deste app.",
    ],
    scamAlert:
      "O SUS e a Farmácia Popular não cobram nada para cadastrar você ou liberar exames. Desconfie de mensagens no WhatsApp pedindo Pix para 'adiantar cirurgia'.",
    legalBasis: "Art. 196 da Constituição Federal e Lei nº 8.080/1990 (Lei Orgânica da Saúde)",
    getLinks: () => [
      {
        label: "Acessar Meu SUS Digital (gov.br)",
        url: "https://meususdigital.saude.gov.br/",
        officialDomain: "meususdigital.saude.gov.br",
      },
      {
        label: "Lista de remédios gratuitos da Farmácia Popular",
        url: "https://www.gov.br/saude/pt-br/composicao/sectics/farmacia-popular",
        officialDomain: "gov.br",
      },
    ],
  },
  {
    id: "prefeitura-rua",
    title: "Pedir conserto de buraco, poste apagado, lixo ou poda na sua rua",
    shortTitle: "Buraco, luz e lixo",
    category: "cidade",
    sphere: "municipio",
    isFree: "100% gratuito",
    estimatedTime: "Registro em 3 minutos",
    keywords: ["buraco", "asfalto", "poste", "luz", "iluminacao", "lixo", "arvore", "entulho", "barulho", "prefeitura", "156", "rua"],
    plainSummary:
      "Cuidar da rua, iluminação pública, coleta de lixo, limpeza de bueiros e poda de árvores é obrigação da Prefeitura da sua cidade. Você pode abrir um protocolo sem sair de casa.",
    documentsNeeded: [
      "Endereço exato do problema (nome da rua, número próximo ou ponto de referência)",
      "Uma foto do local (opcional, mas ajuda a equipe a encontrar mais rápido)",
      "CPF ou e-mail para acompanhar o número do protocolo",
    ],
    steps: [
      "Procure o canal '156' ou Ouvidoria da Prefeitura da sua cidade (em muitas cidades, basta ligar 156 do celular).",
      "Informe o endereço exato e o tipo de problema (ex.: lâmpada apagada no poste em frente ao nº 120).",
      "Anote o número do protocolo. Se a Prefeitura não resolver no prazo, use a aba 'Pedir (LAI)' aqui no app para cobrar formalmente a previsão do serviço.",
    ],
    scamAlert:
      "A Prefeitura nunca cobra taxa por Pix para tapar buraco, trocar lâmpada pública ou podar árvore em calçada pública.",
    legalBasis: "Art. 30, I e V da Constituição Federal (serviços públicos de interesse local)",
    getLinks: (state, cityName) => [
      ...(cityName.toLowerCase() === "são paulo"
        ? [
            {
              label: "Abrir pedido no Portal SP156 (Prefeitura de SP)",
              url: "https://sp156.prefeitura.sp.gov.br/",
              officialDomain: "sp156.prefeitura.sp.gov.br",
            },
          ]
        : []),
      {
        label: `Procurar canal oficial da Prefeitura de ${cityName}`,
        url: `https://www.google.com/search?q=prefeitura+${encodeURIComponent(cityName)}+${state.uf}+ouvidoria+156+site:gov.br`,
        officialDomain: "gov.br",
      },
      {
        label: "Fala.BR — Ouvidoria Pública Nacional",
        url: "https://falabr.cgu.gov.br/",
        officialDomain: "falabr.cgu.gov.br",
      },
    ],
  },
  {
    id: "bolsa-cadunico",
    title: "CadÚnico, Bolsa Família, Pé-de-Meia e Tarifa Social de Luz",
    shortTitle: "Bolsa Família e CadÚnico",
    category: "beneficios",
    sphere: "federal",
    isFree: "100% gratuito",
    estimatedTime: "Consulta imediata online; cadastro no CRAS",
    keywords: ["bolsa familia", "cadunico", "cras", "auxilio", "beneficio", "tarifa social", "luz", "energia", "pe de meia", "bpc", "loas"],
    plainSummary:
      "O Cadastro Único (CadÚnico) é a porta de entrada para mais de 20 benefícios sociais — incluindo Bolsa Família, desconto de até 65% na conta de luz (Tarifa Social), isenção em concursos e BPC/LOAS.",
    documentsNeeded: [
      "CPF e documento com foto do responsável pela família",
      "CPF ou Certidão de Nascimento de todas as pessoas que moram na mesma casa",
      "Comprovante de residência (conta de água ou luz, se tiver)",
      "Declaração escolar das crianças e adolescentes (se estudam)",
    ],
    steps: [
      "Para saber se já está inscrito ou atualizar dados simples: abra o site ou app oficial 'Meu CadÚnico' com sua conta Gov.br.",
      "Para fazer inscrição nova ou mudar de endereço/renda: vá ao CRAS (Centro de Referência de Assistência Social) do seu bairro — o atendimento é gratuito.",
      "Com o número do NIS em mãos, peça automaticamente a Tarifa Social na sua companhia de energia elétrica.",
    ],
    scamAlert:
      "O Governo Federal nunca envia links por SMS ou WhatsApp pedindo senha do banco ou taxa para liberar Bolsa Família ou BPC.",
    legalBasis: "Lei nº 14.601/2023 (Bolsa Família) e Decreto nº 11.016/2022 (Cadastro Único)",
    getLinks: () => [
      {
        label: "Consultar meu Cadastro Único (gov.br)",
        url: "https://cadunico.dataprev.gov.br/",
        officialDomain: "cadunico.dataprev.gov.br",
      },
      {
        label: "Encontrar o CRAS mais próximo (Mapa MOPS)",
        url: "https://aplicacoes.mds.gov.br/sagi/mops/",
        officialDomain: "mds.gov.br",
      },
    ],
  },
  {
    id: "inss-aposentadoria",
    title: "Aposentadoria, Auxílio-Doença, BPC/LOAS e Extrato no Meu INSS",
    shortTitle: "INSS e Aposentadoria",
    category: "trabalho",
    sphere: "federal",
    isFree: "100% gratuito (não precisa pagar despachante)",
    estimatedTime: "Pedido online em 10 minutos",
    keywords: ["inss", "aposentadoria", "auxilio doenca", "pericia", "bpc", "loas", "pensao", "beneficio", "extrato", "cnis", "135"],
    plainSummary:
      "Você pode pedir aposentadoria, auxílio por incapacidade (auxílio-doença), salário-maternidade, pensão ou BPC direto pelo celular no Meu INSS — ou ligando de graça no 135.",
    documentsNeeded: [
      "Conta Gov.br (CPF e senha)",
      "Laudos médicos recentes com CID, assinatura e carimbo (em caso de auxílio-doença ou BPC)",
      "Carteira de Trabalho ou carnês de contribuição antigos (se faltarem registros no extrato CNIS)",
    ],
    steps: [
      "Acesse o Meu INSS (site ou aplicativo oficial) usando seu CPF e senha Gov.br.",
      "Toque em 'Novo Pedido' e digite o que você precisa (ex.: 'Aposentadoria', 'Benefício por Incapacidade' ou 'BPC').",
      "Anexe fotos legíveis dos documentos ou laudos médicos — você acompanha tudo pelo celular sem pegar fila.",
      "Se preferir ajuda por telefone, ligue de graça para a Central 135 (segunda a sábado, das 7h às 22h).",
    ],
    scamAlert:
      "Você não precisa pagar intermediários para dar entrada no INSS. Nunca informe sua senha do Gov.br a desconhecidos.",
    legalBasis: "Lei nº 8.213/1991 (Planos de Benefícios da Previdência Social) e Lei nº 8.742/1993 (LOAS)",
    getLinks: () => [
      {
        label: "Abrir Meu INSS Oficial",
        url: "https://meu.inss.gov.br/",
        officialDomain: "meu.inss.gov.br",
      },
    ],
  },
  {
    id: "defensoria-advogado",
    title: "Preciso de advogado gratuito (Defensoria Pública)",
    shortTitle: "Advogado gratuito",
    category: "justica",
    sphere: "estado",
    isFree: "100% gratuito para quem não pode pagar advogado",
    estimatedTime: "Agendamento online ou presencial",
    keywords: ["advogado", "defensoria", "justica", "processo", "pensao alimenticia", "divorcio", "guarda", "despejo", "preso", "processar", "gratuito"],
    plainSummary:
      "A Defensoria Pública oferece orientação jurídica e advogados públicos gratuitos para quem precisa resolver problemas de pensão alimentícia, divórcio, saúde (remédio/cirurgia negada), moradia, consumidor ou defesa criminal.",
    documentsNeeded: [
      "RG e CPF",
      "Comprovante de residência",
      "Comprovante de renda familiar (holerite, extrato bancário ou declaração de autônomo/desempregado)",
      "Documentos do problema (mensagens, contratos, receita médica, certidões)",
    ],
    steps: [
      "Verifique se seu caso é estadual (pensão, família, saúde, moradia, consumidor) ou federal (INSS, Caixa, Bolsa Família).",
      "Entre no site oficial da Defensoria Pública do seu Estado (ou na DPU para casos federais) para agendar atendimento.",
      "Separe provas simples do caso (fotos, conversas, protocolos) — o Defensor Público explica todos os seus direitos sem cobrar nada.",
    ],
    scamAlert:
      "Defensores Públicos são servidores concursados e NUNCA cobram honorários, taxas de cartório via Pix ou porcentagem da causa.",
    legalBasis: "Art. 5º, LXXIV e Art. 134 da Constituição Federal; Lei Complementar nº 80/1994",
    getLinks: (state) => [
      {
        label: `Procurar Defensoria Pública de ${state.name}`,
        url: `https://www.google.com/search?q=defensoria+publica+${encodeURIComponent(state.name)}+agendamento+oficial`,
        officialDomain: "def.br / gov.br",
      },
      {
        label: "Defensoria Pública da União (INSS, Caixa, Gov. Federal)",
        url: "https://www.dpu.def.br/",
        officialDomain: "dpu.def.br",
      },
    ],
  },
  {
    id: "procon-consumidor",
    title: "Empresa me enganou, cobrou errado ou não entregou (Consumidor.gov / Procon)",
    shortTitle: "Reclamar de empresa",
    category: "justica",
    sphere: "federal",
    isFree: "100% gratuito",
    estimatedTime: "Resposta oficial da empresa em até 10 dias",
    keywords: ["procon", "consumidor", "banco", "cartao", "cobranca", "golpe", "celular", "internet", "companhia aerea", "voo", "entrega", "reembolso", "cancelar"],
    plainSummary:
      "Se um banco, operadora, loja, plano de saúde ou companhia aérea desrespeitou seus direitos, o Consumidor.gov.br (do Ministério da Justiça) obriga a empresa cadastrada a responder oficialmente em até 10 dias — com altíssimo índice de solução.",
    documentsNeeded: [
      "Conta Gov.br (CPF e senha)",
      "Número do protocolo de atendimento da empresa (se já tentou resolver com ela)",
      "Nota fiscal, fatura, print de conversa ou comprovante do pagamento",
    ],
    steps: [
      "Acesse o site oficial Consumidor.gov.br e faça login com sua conta Gov.br.",
      "Busque o nome da empresa, conte o que aconteceu com clareza e anexe a fatura ou comprovante.",
      "A empresa tem até 10 dias para dar uma solução oficial. Se não resolver, procure o Procon do seu Estado ou o Juizado Especial Cível (Pequenas Causas — gratuito até 20 salários mínimos).",
    ],
    scamAlert:
      "O Consumidor.gov.br e o Procon são 100% gratuitos. Não pague sites que prometem 'limpar nome' ou 'recuperar dinheiro' cobrando adiantado.",
    legalBasis: "Lei nº 8.078/1990 (Código de Defesa do Consumidor)",
    getLinks: (state) => [
      {
        label: "Registrar reclamação no Consumidor.gov.br",
        url: "https://www.consumidor.gov.br/",
        officialDomain: "consumidor.gov.br",
      },
      {
        label: `Procurar Procon de ${state.name}`,
        url: `https://www.google.com/search?q=procon+${encodeURIComponent(state.name)}+site:gov.br`,
        officialDomain: "gov.br",
      },
    ],
  },
  {
    id: "cpf-receita",
    title: "Regularizar CPF, tirar 2ª via ou consultar situação",
    shortTitle: "CPF na Receita",
    category: "documentos",
    sphere: "federal",
    isFree: "100% gratuito pela internet",
    estimatedTime: "Imediato (menos de 5 minutos)",
    keywords: ["cpf", "receita federal", "regularizar", "suspenso", "pendente", "comprovante", "inscricao"],
    plainSummary:
      "Você pode consultar se seu CPF está regular, imprimir o comprovante oficial ou pedir regularização direto no site da Receita Federal, sem enfrentar fila e sem pagar nada.",
    documentsNeeded: [
      "Número do CPF e data de nascimento",
      "Título de eleitor (caso precise regularizar pendência cadastral)",
    ],
    steps: [
      "Entre no portal oficial da Receita Federal (Meu CPF no gov.br).",
      "Digite seu CPF e data de nascimento para emitir o Comprovante de Situação Cadastral na hora.",
      "Se aparecer 'Pendente de Regularização' ou 'Suspenso', o próprio site indica como corrigir online gratuitamente.",
    ],
    scamAlert:
      "A Receita Federal não manda boletos por WhatsApp nem cobra taxa para regularizar CPF pela internet.",
    legalBasis: "Instrução Normativa RFB nº 2.172/2024 (Cadastro de Pessoas Físicas)",
    getLinks: () => [
      {
        label: "Acessar Meu CPF Oficial (gov.br)",
        url: "https://www.gov.br/pt-br/servicos/consultar-cadastro-de-pessoas-fisicas",
        officialDomain: "gov.br",
      },
    ],
  },
  {
    id: "titulo-eleitor",
    title: "Tirar Título de Eleitor, mudar local de votação ou pagar multa",
    shortTitle: "Título de Eleitor",
    category: "documentos",
    sphere: "federal",
    isFree: "Emissão gratuita (multa por ausência custa ~R$ 3,51 por turno)",
    estimatedTime: "10 minutos online",
    keywords: ["titulo", "eleitor", "votar", "tse", "tre", "multa eleitoral", "quitacao", "e-titulo", "justificar"],
    plainSummary:
      "Tudo sobre o Título de Eleitor — emitir certidão de quitação, pagar multa por Pix, mudar o local de votação ou usar o e-Título no celular — é feito direto no site oficial do TSE.",
    documentsNeeded: [
      "Documento oficial com foto e CPF",
      "Comprovante de residência recente (para mudança de cidade/local)",
      "Certificado de quitação militar (para homens que completam 19 anos no ano do alistamento)",
    ],
    steps: [
      "Entre no Autoatendimento Eleitoral oficial do TSE.",
      "Escolha o serviço: Certidão de Quitação, Pagar Multa (sai na hora com Pix) ou Tirar/Transferir Título.",
      "Baixe o aplicativo oficial 'e-Título' na Play Store para ter o documento sempre no celular.",
    ],
    scamAlert:
      "O pagamento de multa eleitoral é feito apenas por guia oficial (GRU / Pix gerado dentro de tse.jus.br) e custa poucos reais.",
    legalBasis: "Lei nº 4.737/1965 (Código Eleitoral) e Resolução TSE nº 23.659/2021",
    getLinks: () => [
      {
        label: "Abrir Autoatendimento do TSE",
        url: "https://www.tse.jus.br/servicos-eleitorais/autoatendimento-eleitoral",
        officialDomain: "tse.jus.br",
      },
    ],
  },
  {
    id: "ctps-seguro",
    title: "Carteira de Trabalho Digital, Seguro-Desemprego e Abono PIS/PASEP",
    shortTitle: "Trabalho e Seguro-Desemprego",
    category: "trabalho",
    sphere: "federal",
    isFree: "100% gratuito",
    estimatedTime: "Pedido online em 5 minutos",
    keywords: ["carteira de trabalho", "ctps", "seguro desemprego", "demissao", "pis", "pasep", "abono", "fgts", "emprego"],
    plainSummary:
      "A Carteira de Trabalho hoje é digital e vinculada ao seu CPF. Pelo mesmo aplicativo oficial você confere contratos assinados, pede Seguro-Desemprego e consulta se tem direito ao Abono Salarial (PIS/PASEP).",
    documentsNeeded: [
      "Conta Gov.br (CPF e senha)",
      "Número do Requerimento do Seguro-Desemprego (entregue pela empresa na demissão sem justa causa)",
    ],
    steps: [
      "Acesse o portal Emprega Brasil ou o app oficial 'Carteira de Trabalho Digital'.",
      "Faça login com sua conta Gov.br.",
      "Toque em 'Benefícios' para pedir Seguro-Desemprego ou conferir o calendário do Abono Salarial.",
    ],
    scamAlert:
      "Não existe taxa para liberar FGTS, PIS/PASEP ou Seguro-Desemprego. Use somente canais oficiais .gov.br ou Caixa.",
    legalBasis: "Lei nº 7.998/1990 (Seguro-Desemprego e Abono Salarial) e Lei nº 13.874/2019 (CTPS Digital)",
    getLinks: () => [
      {
        label: "Acessar Carteira de Trabalho Digital (gov.br)",
        url: "https://www.gov.br/pt-br/servicos/obter-a-carteira-de-trabalho",
        officialDomain: "gov.br",
      },
      {
        label: "Pedir Seguro-Desemprego (Emprega Brasil)",
        url: "https://servicos.mte.gov.br/",
        officialDomain: "mte.gov.br",
      },
    ],
  },
  {
    id: "cnh-detran",
    title: "Renovar CNH, ver pontos na carteira ou licenciamento do veículo",
    shortTitle: "CNH e Detran",
    category: "documentos",
    sphere: "estado",
    isFree: "Consulta gratuita; taxas estaduais variam por serviço",
    estimatedTime: "Consulta imediata",
    keywords: ["cnh", "habilitacao", "motorista", "detran", "multa", "pontos", "carro", "moto", "ipva", "crlv", "documento veiculo"],
    plainSummary:
      "A CNH e o documento do carro (CRLV) são controlados pelo Detran do seu Estado e ficam disponíveis de graça no app oficial Carteira Digital de Trânsito (CDT).",
    documentsNeeded: [
      "Conta Gov.br (nível Prata ou Ouro para CNH digital)",
      "CNH atual ou número do RENAVAM do veículo",
    ],
    steps: [
      "Para baixar a CNH ou o documento do veículo no celular e ver multas: use o app oficial 'Carteira Digital de Trânsito'.",
      "Para renovar CNH ou fazer transferência de veículo: acesse o portal de serviços do seu Estado.",
      "Pelo CDT você também pode aderir ao SNE (Sistema de Notificação Eletrônica) e ter até 40% de desconto em multas se não recorrer.",
    ],
    scamAlert:
      "Cuidado com sites que imitam o Detran no Google cobrando taxas dobradas. Confira sempre se o endereço termina em .gov.br.",
    legalBasis: "Lei nº 9.503/1997 (Código de Trânsito Brasileiro)",
    getLinks: (state) => [
      {
        label: `Serviços de Trânsito — ${state.servicesName}`,
        url: state.servicesUrl,
        officialDomain: new URL(state.servicesUrl).hostname,
      },
      {
        label: "Portal Nacional de Trânsito (SENATRAN / gov.br)",
        url: "https://portalservicos.senatran.serpro.gov.br/",
        officialDomain: "serpro.gov.br",
      },
    ],
  },
  {
    id: "portal-transparencia-federal",
    title: "Consultar gastos do Governo Federal, salários e empresas contratadas",
    shortTitle: "Portal da Transparência",
    category: "transparencia",
    sphere: "federal",
    isFree: "100% gratuito e sem cadastro",
    estimatedTime: "Consulta aberta na hora",
    keywords: ["transparencia", "portal", "gasto", "contrato", "licitacao", "salario", "servidor", "cartao corporativo", "emenda", "obra", "governo federal"],
    plainSummary:
      "No Portal da Transparência da Controladoria-Geral da União (CGU) você pode pesquisar qualquer contrato federal, ver quanto dinheiro chegou para sua cidade, consultar salários de servidores federais e emendas parlamentares.",
    documentsNeeded: [
      "Nenhum documento necessário (a consulta é aberta a qualquer pessoa)",
      "Nome da cidade, empresa, órgão ou servidor que deseja consultar",
    ],
    steps: [
      "Dica rápida: antes de abrir o portal federal, veja na aba 'Dinheiro' deste app o resumo traduzido dos gastos da sua Prefeitura e do seu Estado.",
      "Para pesquisar contratos federais, emendas ou servidores específicos, clique no botão abaixo para ir direto à página oficial de consultas do Portal da Transparência.",
      "Se não encontrar o dado publicado, você tem o direito legal de exigir a informação usando a aba 'Pedir (LAI)' aqui do app.",
    ],
    scamAlert:
      "O Portal da Transparência oficial é mantido pela CGU no endereço portaldatransparencia.gov.br e nunca exige pagamento ou login.",
    legalBasis: "Lei Complementar nº 131/2009 (Lei da Transparência) e Lei nº 12.527/2011 (LAI)",
    getLinks: (state) => [
      {
        label: "Abrir Portal da Transparência Federal (CGU)",
        url: "https://portaldatransparencia.gov.br/",
        officialDomain: "portaldatransparencia.gov.br",
      },
      {
        label: `Portal da Transparência de ${state.name}`,
        url: state.transparencyUrl,
        officialDomain: new URL(state.transparencyUrl).hostname,
      },
    ],
  },
  {
    id: "denuncia-ouvidoria",
    title: "Denunciar mau atendimento, corrupção ou irregularidade em órgão público",
    shortTitle: "Denunciar / Ouvidoria",
    category: "transparencia",
    sphere: "federal",
    isFree: "100% gratuito (permite denúncia anônima)",
    estimatedTime: "Registro em 5 minutos",
    keywords: ["denuncia", "ouvidoria", "corrupcao", "mau atendimento", "falabr", "ministerio publico", "anonimo", "reclamar", "servidor"],
    plainSummary:
      "Se você presenciou desvio de verba, cobrança ilegal, obra abandonada ou mau atendimento público, pode registrar uma denúncia protegida (inclusive anônima) no Fala.BR ou na Ouvidoria do seu Estado.",
    documentsNeeded: [
      "Descrição do que aconteceu, onde e quando (nomes, datas ou fotos ajudam, mas não são obrigatórios)",
      "Conta Gov.br (opcional — para denúncia anônima não precisa se identificar)",
    ],
    steps: [
      "Você pode montar o texto claro do seu pedido ou relato aqui mesmo na aba 'Pedir (LAI)'.",
      "Acesse o Fala.BR (para órgãos federais e centenas de prefeituras/estados integrados) ou a Ouvidoria do seu Estado.",
      "Escolha 'Denúncia' ou 'Reclamação' e guarde o número do protocolo para acompanhar o andamento.",
    ],
    scamAlert:
      "A Lei nº 13.460/2017 protege o sigilo da sua identidade quando você solicita reserva ou faz denúncia anônima.",
    legalBasis: "Lei nº 13.460/2017 (Código de Defesa do Usuário de Serviços Públicos) e Lei nº 12.527/2011",
    getLinks: (state) => [
      {
        label: "Abrir Fala.BR (Plataforma Oficial de Ouvidoria e LAI)",
        url: "https://falabr.cgu.gov.br/",
        officialDomain: "falabr.cgu.gov.br",
      },
      {
        label: `Ouvidoria Oficial de ${state.name}`,
        url: state.ouvidoriaUrl,
        officialDomain: new URL(state.ouvidoriaUrl).hostname,
      },
    ],
  },
  {
    id: "certidoes-gratuitas",
    title: "Tirar 2ª via de Certidão de Nascimento, Casamento ou Óbito",
    shortTitle: "2ª via de Certidão",
    category: "documentos",
    sphere: "federal",
    isFree: "Gratuita para pessoas de baixa renda (Declaração de Hipossuficiência)",
    estimatedTime: "Pedido online ou direto no cartório",
    keywords: ["certidao", "nascimento", "casamento", "obito", "cartorio", "segunda via", "gratuita", "pobreza"],
    plainSummary:
      "A 1ª via da Certidão de Nascimento e de Óbito é sempre gratuita para todos. Quem não tem condições de pagar pela 2ª via também tem direito legal à isenção total assinando uma declaração simples no cartório ou via CRAS/Defensoria.",
    documentsNeeded: [
      "Nome completo, data do nascimento/casamento e nome dos pais",
      "Nome da cidade e do cartório onde foi feito o registro (se souber)",
      "Para isenção da 2ª via: levar número do NIS/CadÚnico ou assinar Declaração de Hipossuficiência no cartório",
    ],
    steps: [
      "Se quiser pedir online (com taxa do cartório): use exclusivamente o portal oficial dos cartórios (Registro Civil).",
      "Se precisar de isenção gratuita por baixa renda: vá ao cartório, ao CRAS ou à Defensoria Pública levando documento e CPF e peça a '2ª via gratuita por hipossuficiência (Lei 9.534/1997)'.",
      "O cartório não pode recusar o pedido de gratuidade quando você declara não ter condições de pagar sem prejudicar o sustento da família.",
    ],
    scamAlert:
      "Evite despachantes online que cobram R$ 150+ por uma certidão que pode ser gratuita ou custar muito menos no portal oficial registrocivil.org.br.",
    legalBasis: "Art. 5º, LXXVI da Constituição Federal e Lei nº 9.534/1997",
    getLinks: () => [
      {
        label: "Portal Oficial dos Cartórios (Registro Civil)",
        url: "https://registrocivil.org.br/",
        officialDomain: "registrocivil.org.br",
      },
    ],
  },
];
