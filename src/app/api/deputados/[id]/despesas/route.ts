import { NextRequest, NextResponse } from "next/server";

interface CamaraExpenseRaw {
  ano: number;
  mes: number;
  tipoDespesa: string;
  dataDocumento: string | null;
  valorDocumento: number;
  valorLiquido: number;
  nomeFornecedor: string;
  cnpjCpfFornecedor: string;
  urlDocumento: string | null;
}

function simplifyExpenseType(raw: string): string {
  const upper = (raw || "").toUpperCase();
  if (upper.includes("COMBUST")) return "Combustíveis e Lubrificantes";
  if (upper.includes("DIVULGA")) return "Divulgação do Mandato (Redes/Gráfica)";
  if (upper.includes("ESCRIT")) return "Aluguel e Manutenção de Escritório";
  if (upper.includes("PASSAG") || upper.includes("AÉREA") || upper.includes("AEREA"))
    return "Passagens Aéreas";
  if (upper.includes("LOCAÇ") || upper.includes("VEÍC") || upper.includes("VEIC"))
    return "Aluguel de Carros / Transporte";
  if (upper.includes("ALIMENTA")) return "Alimentação";
  if (upper.includes("HOSPEDAG")) return "Hospedagem / Hotéis";
  if (upper.includes("TELEFON")) return "Telefonia e Internet";
  if (upper.includes("CONSULTORIA") || upper.includes("PESQUISA"))
    return "Consultorias e Trabalhos Técnicos";
  if (upper.includes("SEGURAN")) return "Serviço de Segurança";
  if (upper.includes("POSTA")) return "Correios e Envios";
  return raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase();
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const numericId = id.replace(/\D/g, "");
  if (!numericId) {
    return NextResponse.json({ error: "Deputado inválido." }, { status: 400 });
  }

  try {
    const res = await fetch(
      `https://dadosabertos.camara.leg.br/api/v2/deputados/${numericId}/despesas?itens=40&ordem=DESC&ordenarPor=dataDocumento`,
      {
        headers: { Accept: "application/json", "User-Agent": "CidadaoClaro/1.0" },
        next: { revalidate: 7200 },
        signal: AbortSignal.timeout(12000),
      }
    );

    if (!res.ok) {
      throw new Error(`Camara despesas status ${res.status}`);
    }

    const json = await res.json();
    const rawList: CamaraExpenseRaw[] = Array.isArray(json.dados) ? json.dados : [];

    const items = rawList.map((e) => {
      const amount = Math.abs(Number(e.valorDocumento) || Number(e.valorLiquido) || 0);
      return {
        year: e.ano,
        month: e.mes,
        date: e.dataDocumento,
        category: simplifyExpenseType(e.tipoDespesa),
        originalCategory: e.tipoDespesa,
        supplier: e.nomeFornecedor || "Fornecedor não informado",
        cnpj: e.cnpjCpfFornecedor || "",
        amount,
        receiptUrl: e.urlDocumento ? e.urlDocumento.replace(/^http:\/\//, "https://") : null,
      };
    });

    const total = items.reduce((acc, i) => acc + i.amount, 0);

    const byCategoryMap = new Map<string, number>();
    for (const item of items) {
      byCategoryMap.set(item.category, (byCategoryMap.get(item.category) ?? 0) + item.amount);
    }

    const categories = Array.from(byCategoryMap.entries())
      .map(([name, amount]) => ({
        name,
        amount,
        sharePercent: total > 0 ? (amount / total) * 100 : 0,
      }))
      .sort((a, b) => b.amount - a.amount);

    return NextResponse.json({
      deputyId: Number(numericId),
      totalRecent: total,
      receiptCount: items.length,
      categories,
      items: items.slice(0, 20),
      source: "Câmara dos Deputados — Cota Parlamentar (CEAP)",
      officialPortalUrl: `https://www.camara.leg.br/deputados/${numericId}`,
    });
  } catch {
    return NextResponse.json(
      { error: "Não conseguimos carregar as notas fiscais da Câmara agora. Tente novamente." },
      { status: 502 }
    );
  }
}
