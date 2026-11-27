import { NextRequest, NextResponse } from "next/server";

interface IbgeCity {
  id: number;
  nome: string;
}

export async function GET(req: NextRequest) {
  const uf = (req.nextUrl.searchParams.get("uf") ?? "SP").toUpperCase().replace(/[^A-Z]/g, "");
  if (uf.length !== 2) {
    return NextResponse.json({ error: "Estado inválido." }, { status: 400 });
  }

  try {
    const res = await fetch(
      `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${uf}/municipios?orderBy=nome`,
      {
        headers: { Accept: "application/json", "User-Agent": "CidadaoClaro/1.0" },
        next: { revalidate: 86400 },
        signal: AbortSignal.timeout(10000),
      }
    );

    if (!res.ok) {
      throw new Error(`IBGE status ${res.status}`);
    }

    const raw: IbgeCity[] = await res.json();
    const cities = raw.map((c) => ({ id: c.id, name: c.nome }));

    return NextResponse.json({
      uf,
      count: cities.length,
      cities,
      source: "IBGE Localidades",
    });
  } catch {
    return NextResponse.json(
      { error: "Não foi possível carregar as cidades do IBGE agora. Tente novamente em instantes." },
      { status: 502 }
    );
  }
}
