import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const rawCep = request.nextUrl.searchParams.get("cep") ?? "";
  const cep = rawCep.replace(/\D/g, "");

  if (cep.length !== 8) {
    return NextResponse.json(
      { error: "Digite um CEP válido com 8 números (exemplo: 01310100)." },
      { status: 400 }
    );
  }

  // Try BrasilAPI first (includes IBGE city & state codes)
  try {
    const res = await fetch(`https://brasilapi.com.br/api/cep/v2/${cep}`, {
      headers: { Accept: "application/json", "User-Agent": "CidadaoClaro/1.0" },
      signal: AbortSignal.timeout(7000),
      next: { revalidate: 86400 },
    });
    if (res.ok) {
      const data = await res.json();
      if (data.city && data.state) {
        return NextResponse.json({
          cep,
          city: data.city,
          state: data.state,
          neighborhood: data.neighborhood || "",
          street: data.street || "",
          ibgeCity: data.ibge?.city || "",
          ibgeState: data.ibge?.state || "",
          source: "BrasilAPI",
        });
      }
    }
  } catch {
    // Fallback to ViaCEP below
  }

  try {
    const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`, {
      headers: { Accept: "application/json", "User-Agent": "CidadaoClaro/1.0" },
      signal: AbortSignal.timeout(7000),
      next: { revalidate: 86400 },
    });
    if (res.ok) {
      const data = await res.json();
      if (!data.erro && data.localidade && data.uf) {
        return NextResponse.json({
          cep,
          city: data.localidade,
          state: data.uf,
          neighborhood: data.bairro || "",
          street: data.logradouro || "",
          ibgeCity: data.ibge || "",
          ibgeState: data.ibge ? String(data.ibge).slice(0, 2) : "",
          source: "ViaCEP",
        });
      }
    }
  } catch {
    // Fall through
  }

  return NextResponse.json(
    { error: "Não encontramos esse CEP. Tente outro ou escolha sua cidade na lista." },
    { status: 404 }
  );
}
