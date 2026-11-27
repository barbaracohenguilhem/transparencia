import { NextRequest, NextResponse } from "next/server";

interface ProposicaoRaw {
  id: number;
  siglaTipo: string;
  numero: number;
  ano: number;
  ementa: string;
  dataApresentacao?: string;
}

export async function GET(req: NextRequest) {
  const keyword = (req.nextUrl.searchParams.get("q") ?? "").trim();

  try {
    const params = new URLSearchParams({
      siglaTipo: "PL",
      ordem: "DESC",
      ordenarPor: "id",
      itens: "12",
    });
    if (keyword) {
      params.set("keywords", keyword);
    }

    const res = await fetch(
      `https://dadosabertos.camara.leg.br/api/v2/proposicoes?${params.toString()}`,
      {
        headers: { Accept: "application/json", "User-Agent": "CidadaoClaro/1.0" },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(12000),
      }
    );

    if (!res.ok) {
      throw new Error(`Camara proposicoes ${res.status}`);
    }

    const json = await res.json();
    const rawList: ProposicaoRaw[] = Array.isArray(json.dados) ? json.dados : [];

    const bills = rawList
      .filter((p) => p.ementa && p.ementa.trim().length > 10)
      .map((p) => ({
        id: p.id,
        code: `${p.siglaTipo} ${p.numero}/${p.ano}`,
        summary: p.ementa.trim(),
        presentedAt: p.dataApresentacao || null,
        officialUrl: `https://www.camara.leg.br/proposicoesWeb/fichadetramitacao?idProposicao=${p.id}`,
        pollUrl: `https://www.camara.leg.br/enquetes/${p.id}`,
      }));

    return NextResponse.json({
      count: bills.length,
      bills,
      source: "Câmara dos Deputados (Projetos de Lei em Tramitação)",
    });
  } catch {
    return NextResponse.json(
      { error: "Não foi possível carregar os projetos de lei agora." },
      { status: 502 }
    );
  }
}
