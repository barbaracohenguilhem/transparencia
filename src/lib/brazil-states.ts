export interface StateInfo {
  uf: string;
  ibgeId: number;
  name: string;
  capital: string;
  capitalIbgeId: number;
  transparencyUrl: string;
  poupatempoName: string;
  poupatempoUrl: string;
  proconUrl: string;
  defensoriaUrl: string;
}

export const BRAZIL_STATES: StateInfo[] = [
  { uf: "AC", ibgeId: 12, name: "Acre", capital: "Rio Branco", capitalIbgeId: 1200401, transparencyUrl: "https://transparencia.ac.gov.br/", poupatempoName: "OCA Acre", poupatempoUrl: "https://www.ac.gov.br/", proconUrl: "https://www.consumidor.gov.br/", defensoriaUrl: "https://defensoria.ac.def.br/" },
  { uf: "AL", ibgeId: 27, name: "Alagoas", capital: "Maceió", capitalIbgeId: 2704302, transparencyUrl: "https://transparencia.al.gov.br/", poupatempoName: "Já! Alagoas", poupatempoUrl: "https://www.alagoasdigital.al.gov.br/", proconUrl: "https://www.procon.al.gov.br/", defensoriaUrl: "https://www.defensoria.al.def.br/" },
  { uf: "AP", ibgeId: 16, name: "Amapá", capital: "Macapá", capitalIbgeId: 1600303, transparencyUrl: "https://transparencia.ap.gov.br/", poupatempoName: "Super Fácil Amapá", poupatempoUrl: "https://superfacil.portal.ap.gov.br/", proconUrl: "https://www.consumidor.gov.br/", defensoriaUrl: "https://www.defensoria.ap.def.br/" },
  { uf: "AM", ibgeId: 13, name: "Amazonas", capital: "Manaus", capitalIbgeId: 1302603, transparencyUrl: "https://www.transparencia.am.gov.br/", poupatempoName: "PAC Amazonas", poupatempoUrl: "https://www.amazonas.am.gov.br/", proconUrl: "https://www.procon.am.gov.br/", defensoriaUrl: "https://www.defensoria.am.def.br/" },
  { uf: "BA", ibgeId: 29, name: "Bahia", capital: "Salvador", capitalIbgeId: 2927408, transparencyUrl: "https://www.transparencia.ba.gov.br/", poupatempoName: "SAC Digital Bahia", poupatempoUrl: "https://www.ba.gov.br/", proconUrl: "https://www.ba.gov.br/procon", defensoriaUrl: "https://www.defensoria.ba.def.br/" },
  { uf: "CE", ibgeId: 23, name: "Ceará", capital: "Fortaleza", capitalIbgeId: 2304400, transparencyUrl: "https://cearatransparente.ce.gov.br/", poupatempoName: "Vapt Vupt Ceará", poupatempoUrl: "https://vaptvupt.sps.ce.gov.br/", proconUrl: "https://www.decon.ce.gov.br/", defensoriaUrl: "https://www.defensoria.ce.def.br/" },
  { uf: "DF", ibgeId: 53, name: "Distrito Federal", capital: "Brasília", capitalIbgeId: 5300108, transparencyUrl: "https://www.transparencia.df.gov.br/", poupatempoName: "Na Hora DF", poupatempoUrl: "https://www.nahora.df.gov.br/", proconUrl: "https://www.procon.df.gov.br/", defensoriaUrl: "https://www.defensoria.df.gov.br/" },
  { uf: "ES", ibgeId: 32, name: "Espírito Santo", capital: "Vitória", capitalIbgeId: 3205309, transparencyUrl: "https://transparencia.es.gov.br/", poupatempoName: "Faça Fácil ES", poupatempoUrl: "https://www.facafacil.es.gov.br/", proconUrl: "https://procon.es.gov.br/", defensoriaUrl: "https://www.defensoria.es.def.br/" },
  { uf: "GO", ibgeId: 52, name: "Goiás", capital: "Goiânia", capitalIbgeId: 5208707, transparencyUrl: "https://www.transparencia.go.gov.br/", poupatempoName: "Vapt Vupt Goiás", poupatempoUrl: "https://vaptvupt.go.gov.br/", proconUrl: "https://www.procon.go.gov.br/", defensoriaUrl: "https://www.defensoria.go.def.br/" },
  { uf: "MA", ibgeId: 21, name: "Maranhão", capital: "São Luís", capitalIbgeId: 2111300, transparencyUrl: "https://www.transparencia.ma.gov.br/", poupatempoName: "Viva Procon MA", poupatempoUrl: "https://www.procon.ma.gov.br/", proconUrl: "https://www.procon.ma.gov.br/", defensoriaUrl: "https://defensoria.ma.def.br/" },
  { uf: "MT", ibgeId: 51, name: "Mato Grosso", capital: "Cuiabá", capitalIbgeId: 5103403, transparencyUrl: "https://www.transparencia.mt.gov.br/", poupatempoName: "Ganha Tempo MT", poupatempoUrl: "https://www.mt.gov.br/", proconUrl: "https://www.procon.mt.gov.br/", defensoriaUrl: "https://www.defensoriapublica.mt.gov.br/" },
  { uf: "MS", ibgeId: 50, name: "Mato Grosso do Sul", capital: "Campo Grande", capitalIbgeId: 5002704, transparencyUrl: "https://www.transparencia.ms.gov.br/", poupatempoName: "Fácil MS", poupatempoUrl: "https://www.ms.gov.br/", proconUrl: "https://www.procon.ms.gov.br/", defensoriaUrl: "https://www.defensoria.ms.def.br/" },
  { uf: "MG", ibgeId: 31, name: "Minas Gerais", capital: "Belo Horizonte", capitalIbgeId: 3106200, transparencyUrl: "https://www.transparencia.mg.gov.br/", poupatempoName: "MG.gov / UAI", poupatempoUrl: "https://www.mg.gov.br/", proconUrl: "https://www.mpmg.mp.br/portal/menu/areas-de-atuacao/cidadania/consumidor/", defensoriaUrl: "https://defensoria.mg.def.br/" },
  { uf: "PA", ibgeId: 15, name: "Pará", capital: "Belém", capitalIbgeId: 1501402, transparencyUrl: "https://www.sistemas.pa.gov.br/portaltransparencia/", poupatempoName: "Estação Cidadania PA", poupatempoUrl: "https://www.pa.gov.br/", proconUrl: "https://www.procon.pa.gov.br/", defensoriaUrl: "https://defensoria.pa.def.br/" },
  { uf: "PB", ibgeId: 25, name: "Paraíba", capital: "João Pessoa", capitalIbgeId: 2507507, transparencyUrl: "https://transparencia.pb.gov.br/", poupatempoName: "Casa da Cidadania PB", poupatempoUrl: "https://paraiba.pb.gov.br/", proconUrl: "https://procon.pb.gov.br/", defensoriaUrl: "https://www.defensoria.pb.def.br/" },
  { uf: "PR", ibgeId: 41, name: "Paraná", capital: "Curitiba", capitalIbgeId: 4106902, transparencyUrl: "https://www.transparencia.pr.gov.br/", poupatempoName: "PIÁ Paraná", poupatempoUrl: "https://www.pia.pr.gov.br/", proconUrl: "https://www.procon.pr.gov.br/", defensoriaUrl: "https://www.defensoriapublica.pr.def.br/" },
  { uf: "PE", ibgeId: 26, name: "Pernambuco", capital: "Recife", capitalIbgeId: 2611606, transparencyUrl: "https://www.transparencia.pe.gov.br/", poupatempoName: "Expresso Cidadão PE", poupatempoUrl: "https://www.pecidadao.pe.gov.br/", proconUrl: "https://www.procon.pe.gov.br/", defensoriaUrl: "https://www.defensoria.pe.def.br/" },
  { uf: "PI", ibgeId: 22, name: "Piauí", capital: "Teresina", capitalIbgeId: 2211001, transparencyUrl: "https://transparencia.pi.gov.br/", poupatempoName: "Gov.pi Cidadão", poupatempoUrl: "https://www.pi.gov.br/", proconUrl: "https://www.mppi.mp.br/internet/procon/", defensoriaUrl: "https://www.defensoria.pi.def.br/" },
  { uf: "RJ", ibgeId: 33, name: "Rio de Janeiro", capital: "Rio de Janeiro", capitalIbgeId: 3304557, transparencyUrl: "https://www.rj.gov.br/transparencia/", poupatempoName: "RJ Digital / Detran-RJ", poupatempoUrl: "https://www.rj.gov.br/", proconUrl: "https://www.procon.rj.gov.br/", defensoriaUrl: "https://www.defensoria.rj.def.br/" },
  { uf: "RN", ibgeId: 24, name: "Rio Grande do Norte", capital: "Natal", capitalIbgeId: 2408102, transparencyUrl: "https://transparencia.rn.gov.br/", poupatempoName: "Central do Cidadão RN", poupatempoUrl: "https://www.rn.gov.br/", proconUrl: "https://www.procon.rn.gov.br/", defensoriaUrl: "https://www.defensoria.rn.def.br/" },
  { uf: "RS", ibgeId: 43, name: "Rio Grande do Sul", capital: "Porto Alegre", capitalIbgeId: 4314902, transparencyUrl: "https://transparencia.rs.gov.br/", poupatempoName: "rs.gov.br / Tudo Fácil", poupatempoUrl: "https://www.rs.gov.br/", proconUrl: "https://www.procon.rs.gov.br/", defensoriaUrl: "https://www.defensoria.rs.def.br/" },
  { uf: "RO", ibgeId: 11, name: "Rondônia", capital: "Porto Velho", capitalIbgeId: 1100205, transparencyUrl: "https://transparencia.ro.gov.br/", poupatempoName: "Tudo Aqui RO", poupatempoUrl: "https://www.ro.gov.br/", proconUrl: "https://www.consumidor.gov.br/", defensoriaUrl: "https://www.defensoria.ro.def.br/" },
  { uf: "RR", ibgeId: 14, name: "Roraima", capital: "Boa Vista", capitalIbgeId: 1400100, transparencyUrl: "https://transparencia.rr.gov.br/", poupatempoName: "Portal de Serviços RR", poupatempoUrl: "https://portal.rr.gov.br/", proconUrl: "https://www.consumidor.gov.br/", defensoriaUrl: "https://www.defensoria.rr.def.br/" },
  { uf: "SC", ibgeId: 42, name: "Santa Catarina", capital: "Florianópolis", capitalIbgeId: 4205407, transparencyUrl: "https://www.transparencia.sc.gov.br/", poupatempoName: "Portal SC", poupatempoUrl: "https://www.sc.gov.br/", proconUrl: "https://www.procon.sc.gov.br/", defensoriaUrl: "https://www.defensoria.sc.def.br/" },
  { uf: "SP", ibgeId: 35, name: "São Paulo", capital: "São Paulo", capitalIbgeId: 3550308, transparencyUrl: "https://www.transparencia.sp.gov.br/", poupatempoName: "Poupatempo SP", poupatempoUrl: "https://www.poupatempo.sp.gov.br/", proconUrl: "https://www.procon.sp.gov.br/", defensoriaUrl: "https://www.defensoria.sp.def.br/" },
  { uf: "SE", ibgeId: 28, name: "Sergipe", capital: "Aracaju", capitalIbgeId: 2800308, transparencyUrl: "https://www.transparencia.se.gov.br/", poupatempoName: "CEAC Sergipe", poupatempoUrl: "https://www.se.gov.br/", proconUrl: "https://procon.se.gov.br/", defensoriaUrl: "https://www.defensoria.se.def.br/" },
  { uf: "TO", ibgeId: 17, name: "Tocantins", capital: "Palmas", capitalIbgeId: 1721000, transparencyUrl: "https://www.transparencia.to.gov.br/", poupatempoName: "É Pra Já TO", poupatempoUrl: "https://www.to.gov.br/", proconUrl: "https://www.to.gov.br/procon", defensoriaUrl: "https://www.defensoria.to.def.br/" },
];

export function getStateByUf(uf: string): StateInfo {
  const found = BRAZIL_STATES.find((s) => s.uf.toUpperCase() === uf.toUpperCase());
  return found ?? BRAZIL_STATES.find((s) => s.uf === "SP")!;
}
