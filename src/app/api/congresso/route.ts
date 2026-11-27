import { NextRequest, NextResponse } from "next/server";

interface CamaraDeputado {
  id: number;
  nome: string;
  siglaPartido: string;
  siglaUf: string;
  urlFoto: string;
  email: string;
}

interface CamaraProposicao {
  id: number;
  siglaTipo: string;
  numero: number;
  ano: number;
  ementa: string;
  dataApresentacao?: string;
}

function toHttps(url?: string): string {
  if (!url) return "";
  return url.replace(/^http:\/\//i, "https://");
}

export async function GET(request: NextRequest) {
  const uf = (request.nextUrl.searchParams.get("uf") ?? "SP").toUpperCase().replace(/[^A-Z]/g, "");
  if (uf.length !== 2) {
    return NextResponse.json({ error: "Estado inválido." }, { status: 400 });
  }

  const [depRes, senRes, propRes] = await Promise.allSettled([
    fetch(
      `https://dadosabertos.camara.leg.br/api/v2/deputados?siglaUf=${uf}&ordem=ASC&ordenarPor=nome&itens=100`,
      {
        headers: { Accept: "application/json", "User-Agent": "CidadaoClaro/1.0" },
        signal: AbortSignal.timeout(10000),
        next: { revalidate: 3600 },
      }
    ),
    fetch("https://legis.senado.leg.br/dadosabertos/senador/lista/atual.json", {
      headers: { Accept: "application/json", "User-Agent": "CidadaoClaro/1.0" },
      signal: AbortSignal.timeout(10000),
      next: { revalidate: 3600 },
    }),
    fetch(
      "https://dadosabertos.camara.leg.br/api/v2/proposicoes?siglaTipo=PL&ordem=DESC&ordenarPor=id&itens=10",
      {
        headers: { Accept: "application/json", "User-Agent": "CidadaoClaro/1.0" },
        signal: AbortSignal.timeout(10000),
        next: { revalidate: 1800 },
      }
    ),
  ]);

  let deputados: Array<{
    id: number;
    nome: string;
    partido: string;
    uf: string;
    foto: string;
    email: string;
    urlPerfil: string;
  }> = [];

  if (depRes.status === "fulfilled" && depRes.value.ok) {
    const json = await depRes.value.json();
    const dados: CamaraDeputado[] = Array.isArray(json.dados) ? json.dados : [];
    deputados = dados.map((d) => ({
      id: d.id,
      nome: d.nome,
      partido: d.siglaPartido,
      uf: d.siglaUf,
      foto: toHttps(d.urlFoto),
      email: d.email || "",
      urlPerfil: `https://www.camara.leg.br/deputados/${d.id}`,
    }));
  }

  let senadores: Array<{
    id: string;
    nome: string;
    nomeCompleto: string;
    partido: string;
    uf: string;
    foto: string;
    email: string;
    urlPerfil: string;
  }> = [];

  if (senRes.status === "fulfilled" && senRes.value.ok) {
    const json = await senRes.value.json();
    const rawList = json?.ListaParlamentarEmExercicio?.Parlamentares?.Parlamentar;
    const list = Array.isArray(rawList) ? rawList : rawList ? [rawList] : [];
    senadores = list
      .map((item: { IdentificacaoParlamentar?: Record<string, string> }) => item.IdentificacaoParlamentar)
      .filter((p): p is Record<string, string> => Boolean(p && p.UfParlamentar === uf))
      .map((p) => ({
        id: p.CodigoParlamentar || p.NomeParlamentar,
        nome: p.NomeParlamentar || "",
        nomeCompleto: p.NomeCompletoParlamentar || p.NomeParlamentar || "",
        partido: p.SiglaPartidoParlamentar || "Sem partido",
        uf: p.UfParlamentar || uf,
        foto: toHttps(p.UrlFotoParlamentar),
        email: p.EmailParlamentar || "",
        urlPerfil: toHttps(p.UrlPaginaParlamentar) || `https://www25.senado.leg.br/web/senadores/senador/-/perfil/${p.CodigoParlamentar}`,
      }));
  }

  let proposicoes: Array<{
    id: number;
    sigla: string;
    numero: number;
    ano: number;
    ementa: string;
    data: string;
    urlOficial: string;
  }> = [];

  if (propRes.status === "fulfilled" && propRes.value.ok) {
    const json = await propRes.value.json();
    const dados: CamaraProposicao[] = Array.isArray(json.dados) ? json.dados : [];
    proposicoes = dados
      .filter((p) => p.ementa && p.ementa.trim().length > 10)
      .slice(0, 8)
      .map((p) => ({
        id: p.id,
        sigla: p.siglaTipo,
        numero: p.numero,
        ano: p.ano,
        ementa: p.ementa,
        data: p.dataApresentacao || "",
        urlOficial: `https://www.camara.leg.br/proposicoesWeb/fichadetramitacao?idProposicao=${p.id}`,
      }));
  }

  return NextResponse.json({
    uf,
    deputados,
    senadores,
    proposicoes,
    fontes: ["Dados Abertos da Câmara dos Deputados", "Dados Abertos do Senado Federal"],
  });
}
