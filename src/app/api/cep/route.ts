import { NextRequest, NextResponse } from "next/server";
import { getStateByUf } from "@/lib/brazil";

export async function GET(req: NextRequest) {
  const rawCep = req.nextUrl.searchParams.get("cep") ?? "";
  const cep = rawCep.replace(/\D/g, "");

  if (cep.length !== 8) {
    return NextResponse.json(
      { error: "Digite um CEP válido com 8 números (exemplo: 04546-004)." },
      { status: 400 }
    );
  }

  // Try ViaCEP first (always includes exact 7-digit IBGE city code), fallback to BrasilAPI
  try {
    const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`, {
      headers: { Accept: "application/json", "User-Agent": "CidadaoClaro/1.0" },
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) {
      const data = await res.json();
      if (!data.erro && data.ibge && data.uf && data.localidade) {
        const stateInfo = getStateByUf(data.uf);
        return NextResponse.json({
          cep,
          city: data.localidade,
          uf: data.uf.toUpperCase(),
          stateName: stateInfo.name,
          neighborhood: data.bairro || "",
          street: data.logradouro || "",
          cityIbgeId: Number(data.ibge),
          stateIbgeId: stateInfo.ibgeId,
          source: "ViaCEP",
        });
      }
    }
  } catch {
    // fallback to BrasilAPI
  }

  try {
    const res = await fetch(`https://brasilapi.com.br/api/cep/v2/${cep}`, {
      headers: { Accept: "application/json", "User-Agent": "CidadaoClaro/1.0" },
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.city && data.state) {
        const stateInfo = getStateByUf(data.state);
        const cityIbgeId = Number(data.ibge?.city) || stateInfo.capitalIbgeId;
        return NextResponse.json({
          cep,
          city: data.city,
          uf: data.state.toUpperCase(),
          stateName: stateInfo.name,
          neighborhood: data.neighborhood || "",
          street: data.street || "",
          cityIbgeId,
          stateIbgeId: stateInfo.ibgeId,
          source: "BrasilAPI",
        });
      }
    }
  } catch {
    // handled below
  }

  return NextResponse.json(
    { error: "Não encontramos esse CEP. Confira os números ou escolha sua cidade na lista." },
    { status: 404 }
  );
}
