import { NextRequest, NextResponse } from "next/server";

interface CamaraDeputyRaw {
  id: number;
  nome: string;
  siglaPartido: string;
  siglaUf: string;
  urlFoto: string;
  email: string | null;
}

interface SenadoRaw {
  IdentificacaoParlamentar?: {
    CodigoParlamentar?: string;
    NomeParlamentar?: string;
    NomeCompletoParlamentar?: string;
    SiglaPartidoParlamentar?: string;
    UfParlamentar?: string;
    UrlFotoParlamentar?: string;
    EmailParlamentar?: string;
    UrlPaginaParlamentar?: string;
  };
}

export async function GET(req: NextRequest) {
  const uf = (req.nextUrl.searchParams.get("uf") ?? "SP").toUpperCase().replace(/[^A-Z]/g, "");
  if (uf.length !== 2) {
    return NextResponse.json({ error: "Estado (UF) inválido." }, { status: 400 });
  }

  const [camaraResult, senadoResult] = await Promise.allSettled([
    fetch(
      `https://dadosabertos.camara.leg.br/api/v2/deputados?siglaUf=${uf}&ordem=ASC&ordenarPor=nome&itens=100`,
      {
        headers: { Accept: "application/json", "User-Agent": "CidadaoClaro/1.0" },
        next: { revalidate: 21600 },
        signal: AbortSignal.timeout(12000),
      }
    ).then((r) => (r.ok ? r.json() : Promise.reject(new Error(`Camara ${r.status}`)))),
    fetch("https://legis.senado.leg.br/dadosabertos/senador/lista/atual.json", {
      headers: { Accept: "application/json", "User-Agent": "CidadaoClaro/1.0" },
      next: { revalidate: 21600 },
      signal: AbortSignal.timeout(12000),
    }).then((r) => (r.ok ? r.json() : Promise.reject(new Error(`Senado ${r.status}`)))),
  ]);

  const deputies =
    camaraResult.status === "fulfilled" && Array.isArray(camaraResult.value?.dados)
      ? (camaraResult.value.dados as CamaraDeputyRaw[]).map((d) => ({
          id: d.id,
          name: d.nome,
          party: d.siglaPartido,
          uf: d.siglaUf,
          photo: d.urlFoto?.replace(/^http:\/\//, "https://") || "",
          email: d.email || "",
          profileUrl: `https://www.camara.leg.br/deputados/${d.id}`,
        }))
      : [];

  let senators: Array<{
    id: string;
    name: string;
    fullName: string;
    party: string;
    uf: string;
    photo: string;
    email: string;
    profileUrl: string;
  }> = [];

  if (senadoResult.status === "fulfilled") {
    const rawList: SenadoRaw[] =
      senadoResult.value?.ListaParlamentarEmExercicio?.Parlamentares?.Parlamentar ?? [];
    senators = rawList
      .map((item) => item.IdentificacaoParlamentar)
      .filter((p): p is NonNullable<typeof p> => Boolean(p && p.UfParlamentar === uf))
      .map((p) => ({
        id: p.CodigoParlamentar || "",
        name: p.NomeParlamentar || "",
        fullName: p.NomeCompletoParlamentar || p.NomeParlamentar || "",
        party: p.SiglaPartidoParlamentar || "",
        uf: p.UfParlamentar || uf,
        photo: p.UrlFotoParlamentar?.replace(/^http:\/\//, "https://") || "",
        email: p.EmailParlamentar || "",
        profileUrl:
          p.UrlPaginaParlamentar?.replace(/^http:\/\//, "https://") ||
          `https://www25.senado.leg.br/web/senadores/senador/-/perfil/${p.CodigoParlamentar}`,
      }));
  }

  return NextResponse.json({
    uf,
    deputies,
    senators,
    sources: [
      "Câmara dos Deputados (Dados Abertos)",
      "Senado Federal (Dados Abertos)",
    ],
  });
}
