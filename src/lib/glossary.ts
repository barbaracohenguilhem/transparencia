export interface GlossaryTerm {
  term: string;
  plainTranslation: string;
  example: string;
  category: "Dinheiro Público" | "Direitos & Leis" | "Política";
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: "Despesa Empenhada vs. Liquidada vs. Paga",
    plainTranslation:
      "São as 3 etapas de uma compra do governo. Empenhada = o governo reservou o dinheiro. Liquidada = o produto/obra foi entregue e conferido. Paga = o dinheiro realmente saiu da conta pública.",
    example:
      "Se a prefeitura empenhou R$ 1 milhão para remédios, mas só pagou R$ 200 mil, a maior parte ainda não foi entregue ou quitada.",
    category: "Dinheiro Público",
  },
  {
    term: "Dotação Orçamentária",
    plainTranslation:
      "É o limite máximo de dinheiro que a lei autorizou o governo a gastar em uma área durante o ano (como o 'teto' daquele departamento).",
    example: "Dotação inicial de Saúde = quanto a Câmara aprovou para a Saúde no começo do ano.",
    category: "Dinheiro Público",
  },
  {
    term: "Licitação, Pregão e Dispensa",
    plainTranslation:
      "Licitação é a disputa obrigatória entre empresas para o governo comprar pelo melhor preço. Pregão é o tipo mais comum (como um leilão reverso). Dispensa acontece em emergências ou compras pequenas autorizadas por lei.",
    example: "Antes de comprar merenda escolar, a prefeitura faz um pregão para escolher quem oferece qualidade pelo menor preço.",
    category: "Dinheiro Público",
  },
  {
    term: "LAI (Lei de Acesso à Informação) e e-SIC",
    plainTranslation:
      "É a lei federal (nº 12.527/2011) que dá a QUALQUER pessoa o direito de fazer perguntas ao governo — e obriga o órgão a responder em até 20 dias, sem precisar justificar por quê.",
    example: "Você pode perguntar quantas crianças aguardam vaga na creche do seu bairro e qual a previsão de novas turmas.",
    category: "Direitos & Leis",
  },
  {
    term: "Transparência Ativa vs. Passiva",
    plainTranslation:
      "Ativa é quando o governo já publica os dados no site por conta própria (como salários e orçamentos). Passiva é quando o cidadão precisa enviar um pedido (LAI) para receber a informação.",
    example: "Ver o orçamento da sua cidade aqui é transparência ativa; usar o gerador LAI é transparência passiva.",
    category: "Direitos & Leis",
  },
  {
    term: "Município vs. Estado vs. União (Quem faz o quê?)",
    plainTranslation:
      "Prefeitura (Município): creches, postos de saúde (UBS), coleta de lixo, asfalto, ônibus local. Estado: polícia, RG, Detran, ensino médio, hospitais estaduais. União (Federal): INSS, CPF, Bolsa Família, rodovias federais, leis nacionais.",
    example: "Buraco na rua? Prefeitura. Tirar RG ou chamar Polícia? Estado. Aposentadoria? Governo Federal (INSS).",
    category: "Política",
  },
  {
    term: "Cota Parlamentar (CEAP)",
    plainTranslation:
      "É o dinheiro extra (além do salário) que cada Deputado Federal pode usar para pagar despesas do mandato: passagens aéreas, gasolina, aluguel de escritório no estado, divulgação e consultorias.",
    example: "Na aba Brasília você pode clicar em qualquer deputado do seu estado e abrir as notas fiscais reais dessa cota.",
    category: "Política",
  },
  {
    term: "Diário Oficial",
    plainTranslation:
      "É o 'jornal oficial' onde prefeituras, estados e a União precisam publicar leis, contratos, concursos e nomeações para que passem a valer.",
    example: "Uma contratação sem licitação ou a abertura de um concurso só tem validade legal depois de sair no Diário Oficial.",
    category: "Direitos & Leis",
  },
  {
    term: "Executivo, Legislativo e Judiciário",
    plainTranslation:
      "Executivo = quem administra e executa (Prefeito, Governador, Presidente). Legislativo = quem cria leis e fiscaliza o dinheiro (Vereadores, Deputados, Senadores). Judiciário = juízes que julgam conflitos e garantem direitos.",
    example: "O Prefeito propõe onde gastar o dinheiro, mas os Vereadores precisam aprovar e fiscalizar.",
    category: "Política",
  },
  {
    term: "Restos a Pagar",
    plainTranslation:
      "São contas que o governo prometeu pagar em um ano (empenhou), mas deixou para quitar só no ano seguinte.",
    example: "Uma reforma contratada em dezembro que só foi paga em fevereiro do ano seguinte entra como 'Restos a Pagar'.",
    category: "Dinheiro Público",
  },
  {
    term: "Ouvidoria vs. Pedido de Informação (LAI)",
    plainTranslation:
      "Ouvidoria serve para reclamar, elogiar, sugerir ou denunciar um serviço que falhou (prazo: 30 dias). Pedido LAI serve para pedir dados, números, contratos ou documentos públicos (prazo: 20 dias).",
    example: "Reclamar de fila no posto = Ouvidoria. Pedir a lista de remédios comprados e em estoque no posto = LAI.",
    category: "Direitos & Leis",
  },
  {
    term: "Linguagem Simples (Lei do Governo Digital)",
    plainTranslation:
      "É o direito previsto na Lei nº 14.129/2021 de que serviços e portais públicos falem de forma clara, direta e acessível — sem juridiquês nem termos difíceis.",
    example: "É exatamente esse princípio que guia todo o aplicativo Cidadão Claro!",
    category: "Direitos & Leis",
  },
];
