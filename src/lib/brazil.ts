export interface StateInfo {
  uf: string;
  ibgeId: number;
  name: string;
  capital: string;
  capitalIbgeId: number;
  transparencyUrl: string;
  servicesName: string;
  servicesUrl: string;
  ouvidoriaUrl: string;
}

export const BRAZIL_STATES: StateInfo[] = [
  { uf: "AC", ibgeId: 12, name: "Acre", capital: "Rio Branco", capitalIbgeId: 1200401, transparencyUrl: "https://transparencia.ac.gov.br/", servicesName: "OCA Acre", servicesUrl: "https://www.ac.gov.br/", ouvidoriaUrl: "https://falabr.cgu.gov.br/" },
  { uf: "AL", ibgeId: 27, name: "Alagoas", capital: "Maceió", capitalIbgeId: 2704302, transparencyUrl: "https://transparencia.al.gov.br/", servicesName: "Já! Alagoas", servicesUrl: "https://www.alagoasdigital.al.gov.br/", ouvidoriaUrl: "https://e-ouv.al.gov.br/" },
  { uf: "AP", ibgeId: 16, name: "Amapá", capital: "Macapá", capitalIbgeId: 1600303, transparencyUrl: "https://transparencia.ap.gov.br/", servicesName: "Super Fácil Amapá", servicesUrl: "https://superfacil.portal.ap.gov.br/", ouvidoriaUrl: "https://falabr.cgu.gov.br/" },
  { uf: "AM", ibgeId: 13, name: "Amazonas", capital: "Manaus", capitalIbgeId: 1302603, transparencyUrl: "https://www.transparencia.am.gov.br/", servicesName: "PAC Amazonas", servicesUrl: "https://www.amazonas.am.gov.br/", ouvidoriaUrl: "https://falabr.cgu.gov.br/" },
  { uf: "BA", ibgeId: 29, name: "Bahia", capital: "Salvador", capitalIbgeId: 2927408, transparencyUrl: "https://www.transparencia.ba.gov.br/", servicesName: "SAC Digital Bahia", servicesUrl: "https://www.ba.gov.br/", ouvidoriaUrl: "https://www.ouvidoria.ba.gov.br/" },
  { uf: "CE", ibgeId: 23, name: "Ceará", capital: "Fortaleza", capitalIbgeId: 2304400, transparencyUrl: "https://cearatransparente.ce.gov.br/", servicesName: "Vapt Vupt Ceará", servicesUrl: "https://vaptvupt.sps.ce.gov.br/", ouvidoriaUrl: "https://cearatransparente.ce.gov.br/" },
  { uf: "DF", ibgeId: 53, name: "Distrito Federal", capital: "Brasília", capitalIbgeId: 5300108, transparencyUrl: "https://www.transparencia.df.gov.br/", servicesName: "Na Hora DF", servicesUrl: "https://www.nahora.df.gov.br/", ouvidoriaUrl: "https://www.participa.df.gov.br/" },
  { uf: "ES", ibgeId: 32, name: "Espírito Santo", capital: "Vitória", capitalIbgeId: 3205309, transparencyUrl: "https://transparencia.es.gov.br/", servicesName: "Faça Fácil ES", servicesUrl: "https://www.facafacil.es.gov.br/", ouvidoriaUrl: "https://ouvidoria.es.gov.br/" },
  { uf: "GO", ibgeId: 52, name: "Goiás", capital: "Goiânia", capitalIbgeId: 5208707, transparencyUrl: "https://www.transparencia.go.gov.br/", servicesName: "Vapt Vupt Goiás", servicesUrl: "https://vaptvupt.go.gov.br/", ouvidoriaUrl: "https://www.ouvidoria.go.gov.br/" },
  { uf: "MA", ibgeId: 21, name: "Maranhão", capital: "São Luís", capitalIbgeId: 2111300, transparencyUrl: "https://www.transparencia.ma.gov.br/", servicesName: "Viva Procon MA", servicesUrl: "https://www.procon.ma.gov.br/", ouvidoriaUrl: "https://www.ouvidoria.ma.gov.br/" },
  { uf: "MT", ibgeId: 51, name: "Mato Grosso", capital: "Cuiabá", capitalIbgeId: 5103403, transparencyUrl: "https://www.transparencia.mt.gov.br/", servicesName: "Ganha Tempo MT", servicesUrl: "https://www.mt.gov.br/", ouvidoriaUrl: "https://www.ouvidoria.mt.gov.br/" },
  { uf: "MS", ibgeId: 50, name: "Mato Grosso do Sul", capital: "Campo Grande", capitalIbgeId: 5002704, transparencyUrl: "https://www.transparencia.ms.gov.br/", servicesName: "Fácil MS", servicesUrl: "https://www.ms.gov.br/", ouvidoriaUrl: "https://www.ouvidorias.ms.gov.br/" },
  { uf: "MG", ibgeId: 31, name: "Minas Gerais", capital: "Belo Horizonte", capitalIbgeId: 3106200, transparencyUrl: "https://www.transparencia.mg.gov.br/", servicesName: "MG.gov / UAI", servicesUrl: "https://www.mg.gov.br/", ouvidoriaUrl: "https://www.ouvidoriageral.mg.gov.br/" },
  { uf: "PA", ibgeId: 15, name: "Pará", capital: "Belém", capitalIbgeId: 1501402, transparencyUrl: "https://www.sistemas.pa.gov.br/portaltransparencia/", servicesName: "Estação Cidadania PA", servicesUrl: "https://www.pa.gov.br/", ouvidoriaUrl: "https://www.ouvidoria.pa.gov.br/" },
  { uf: "PB", ibgeId: 25, name: "Paraíba", capital: "João Pessoa", capitalIbgeId: 2507507, transparencyUrl: "https://transparencia.pb.gov.br/", servicesName: "Casa da Cidadania PB", servicesUrl: "https://paraiba.pb.gov.br/", ouvidoriaUrl: "https://paraiba.pb.gov.br/diretas/controladoria-geral-do-estado" },
  { uf: "PR", ibgeId: 41, name: "Paraná", capital: "Curitiba", capitalIbgeId: 4106902, transparencyUrl: "https://www.transparencia.pr.gov.br/", servicesName: "PIÁ Paraná", servicesUrl: "https://www.pia.pr.gov.br/", ouvidoriaUrl: "https://www.transparencia.pr.gov.br/" },
  { uf: "PE", ibgeId: 26, name: "Pernambuco", capital: "Recife", capitalIbgeId: 2611606, transparencyUrl: "https://www.transparencia.pe.gov.br/", servicesName: "Expresso Cidadão PE", servicesUrl: "https://www.pecidadao.pe.gov.br/", ouvidoriaUrl: "https://ouvidoria.pe.gov.br/" },
  { uf: "PI", ibgeId: 22, name: "Piauí", capital: "Teresina", capitalIbgeId: 2211001, transparencyUrl: "https://transparencia.pi.gov.br/", servicesName: "Gov.pi Cidadão", servicesUrl: "https://www.pi.gov.br/", ouvidoriaUrl: "https://falabr.cgu.gov.br/" },
  { uf: "RJ", ibgeId: 33, name: "Rio de Janeiro", capital: "Rio de Janeiro", capitalIbgeId: 3304557, transparencyUrl: "https://www.rj.gov.br/transparencia/", servicesName: "RJ Digital", servicesUrl: "https://www.rj.gov.br/", ouvidoriaUrl: "https://www.rj.gov.br/ouvidoria/" },
  { uf: "RN", ibgeId: 24, name: "Rio Grande do Norte", capital: "Natal", capitalIbgeId: 2408102, transparencyUrl: "https://transparencia.rn.gov.br/", servicesName: "Central do Cidadão RN", servicesUrl: "https://www.rn.gov.br/", ouvidoriaUrl: "https://falabr.cgu.gov.br/" },
  { uf: "RS", ibgeId: 43, name: "Rio Grande do Sul", capital: "Porto Alegre", capitalIbgeId: 4314902, transparencyUrl: "https://transparencia.rs.gov.br/", servicesName: "rs.gov.br / Tudo Fácil", servicesUrl: "https://www.rs.gov.br/", ouvidoriaUrl: "https://www.rs.gov.br/carta-de-servicos/servicos?servico=840" },
  { uf: "RO", ibgeId: 11, name: "Rondônia", capital: "Porto Velho", capitalIbgeId: 1100205, transparencyUrl: "https://transparencia.ro.gov.br/", servicesName: "Tudo Aqui RO", servicesUrl: "https://www.ro.gov.br/", ouvidoriaUrl: "https://falabr.cgu.gov.br/" },
  { uf: "RR", ibgeId: 14, name: "Roraima", capital: "Boa Vista", capitalIbgeId: 1400100, transparencyUrl: "https://transparencia.rr.gov.br/", servicesName: "Portal de Serviços RR", servicesUrl: "https://portal.rr.gov.br/", ouvidoriaUrl: "https://falabr.cgu.gov.br/" },
  { uf: "SC", ibgeId: 42, name: "Santa Catarina", capital: "Florianópolis", capitalIbgeId: 4205407, transparencyUrl: "https://www.transparencia.sc.gov.br/", servicesName: "Portal SC", servicesUrl: "https://www.sc.gov.br/", ouvidoriaUrl: "https://www.ouvidoria.sc.gov.br/" },
  { uf: "SP", ibgeId: 35, name: "São Paulo", capital: "São Paulo", capitalIbgeId: 3550308, transparencyUrl: "https://www.transparencia.sp.gov.br/", servicesName: "Poupatempo SP", servicesUrl: "https://www.poupatempo.sp.gov.br/", ouvidoriaUrl: "https://fala.sp.gov.br/" },
  { uf: "SE", ibgeId: 28, name: "Sergipe", capital: "Aracaju", capitalIbgeId: 2800308, transparencyUrl: "https://www.transparencia.se.gov.br/", servicesName: "CEAC Sergipe", servicesUrl: "https://www.se.gov.br/", ouvidoriaUrl: "https://www.ouvidoria.se.gov.br/" },
  { uf: "TO", ibgeId: 17, name: "Tocantins", capital: "Palmas", capitalIbgeId: 1721000, transparencyUrl: "https://www.transparencia.to.gov.br/", servicesName: "É Pra Já TO", servicesUrl: "https://www.to.gov.br/", ouvidoriaUrl: "https://www.to.gov.br/ouvidoria" },
];

export function getStateByUf(uf: string): StateInfo {
  return BRAZIL_STATES.find((s) => s.uf === uf.toUpperCase()) ?? BRAZIL_STATES.find((s) => s.uf === "SP")!;
}

export interface GlossaryItem {
  term: string;
  simple: string;
  example: string;
}

export const PLAIN_GLOSSARY: GlossaryItem[] = [
  {
    term: "Despesa Empenhada, Liquidada e Paga",
    simple:
      "São as 3 etapas de qualquer compra do governo: Empenhada é quando o dinheiro foi reservado; Liquidada é quando a empresa entregou o produto ou serviço; Paga é quando o dinheiro saiu mesmo da conta pública.",
    example:
      "A Prefeitura reserva R$ 100 mil para comprar remédios (empenhado), recebe as caixas no posto (liquidado) e faz o Pix para a distribuidora (pago).",
  },
  {
    term: "LAI (Lei de Acesso à Informação — Lei 12.527/2011)",
    simple:
      "É a lei que garante que qualquer pessoa pode pedir documentos, contratos ou explicações a qualquer prefeitura, estado ou órgão federal, de graça e sem precisar explicar o motivo.",
    example:
      "Você pode perguntar quantas vagas de creche faltam no seu bairro e o governo tem até 20 dias para responder.",
  },
  {
    term: "e-SIC / Fala.BR",
    simple:
      "É o balcão online onde você registra pedidos pela LAI, faz denúncias ou envia reclamações para órgãos públicos e recebe um número de protocolo.",
    example:
      "Pelo site falabr.cgu.gov.br você acompanha se o governo cumpriu o prazo de resposta.",
  },
  {
    term: "Licitação e Pregão",
    simple:
      "É a disputa pública onde empresas apresentam preços para vender produtos ou fazer obras para o governo, para que o poder público escolha a melhor proposta com transparência.",
    example:
      "Antes de comprar merenda escolar, a Prefeitura abre um pregão para várias empresas competirem pelo menor preço.",
  },
  {
    term: "Cota Parlamentar (CEAP)",
    simple:
      "É o dinheiro público extra (além do salário) que deputados federais podem usar para pagar despesas ligadas ao mandato, como passagens aéreas, gasolina, aluguel de escritório e divulgação.",
    example:
      "Na aba Brasília deste app você pode ver as notas fiscais reais de cada deputado do seu Estado.",
  },
  {
    term: "Município, Estado e União — Quem faz o quê?",
    simple:
      "Município (Prefeitura) cuida das ruas, postos de saúde (UBS), creches e lixo. Estado cuida do RG, polícia, Detran, ensino médio e hospitais estaduais. União (Governo Federal) cuida do INSS, CPF, Bolsa Família e leis nacionais.",
    example:
      "Poste apagado = Prefeitura. Renovar RG ou CNH = Estado. Aposentadoria no INSS = Governo Federal.",
  },
  {
    term: "Diário Oficial",
    simple:
      "É o jornal oficial do governo onde toda lei nova, contrato assinado, concurso público e nomeação precisa ser publicada para ter validade.",
    example:
      "Quando a Prefeitura contrata uma empresa para reformar uma praça, o extrato do contrato sai no Diário Oficial.",
  },
  {
    term: "Transparência Ativa vs. Transparência Passiva",
    simple:
      "Ativa é quando o governo já publica os dados na internet sem ninguém pedir (como o orçamento na aba Dinheiro). Passiva é quando você pede um dado específico usando a LAI.",
    example:
      "Se o dado não está no Portal da Transparência (ativa), você usa a aba Pedir (passiva) para exigir a entrega.",
  },
];
