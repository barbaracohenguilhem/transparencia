import { NextRequest, NextResponse } from "next/server";

interface IbgeMunicipio {
  id: number;
  nome: string;
}

export async function GET(request: NextRequest) {
  const uf = (request.nextUrl.searchParams.get("uf") ?? "SP").toUpperCase().replace(/[^A-Z]/g, "");
  if (uf.length !== 2) {
    return NextResponse.json({ error: "Estado inválido." }, { status: 400 });
  }

  try {
    const res = await fetch(
      `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${uf}/municipios?orderBy=nome`,
      {
        headers: { Accept: "application/json", "User-Agent": "CidadaoClaro/1.0" },
        signal: AbortSignal.timeout(9000),
        next: { revalidate: 86400 },
      }
    );

    if (!res.ok) {
      return NextResponse.json({ error: "Serviço do IBGE indisponível no momento." }, { status: 502 });
    }

    const raw: IbgeMunicipio[] = await res.json();
    const municipios = raw.map((m) => ({
      id: String(m.id),
      nome: m.nome,
    }));

    return NextResponse.json({ uf, municipios });
  } catch {
    return NextResponse.json({ error: "Não foi possível carregar as cidades pelo IBGE." }, { status: 502 });
  }
}
