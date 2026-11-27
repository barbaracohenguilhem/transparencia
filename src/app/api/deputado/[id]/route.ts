import { NextRequest, NextResponse } from "next/server";
import { translateExpenseType } from "@/lib/brazil";

interface CamaraDespesa {
  ano: number;
  mes: number;
  tipoDespesa: string;
  dataDocumento: string;
  valorDocumento: number;
  valorLiquido: number;
  urlDocumento: string | null;
  nomeFornecedor: string;
  cnpjCpfFornecedor: string;
}

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const cleanId = id.replace(/\D/g, "");
  if (!cleanId) {
    return NextResponse.json({ error: "ID de deputado inválido." }, { status: 400 });
  }

  try {
    const res = await fetch(
      `https://dadosabertos.camara.leg.br/api/v2/deputados/${cleanId}/despesas?itens=25&ordem=DESC&ordenarPor=dataDocumento`,
      {
        headers: { Accept: "application/json", "User-Agent": "CidadaoClaro/1.0" },
        signal: AbortSignal.timeout(10000),
        next: { revalidate: 1800 },
      }
    );

    if (!res.ok) {
      return NextResponse.json(
        { error: "Não foi possível consultar as despesas na Câmara agora." },
        { status: 502 }
      );
    }

    const json = await res.json();
    const raw: CamaraDespesa[] = Array.isArray(json.dados) ? json.dados : [];

    const despesas = raw.map((d, idx) => {
      const valor = d.valorDocumento > 0 ? d.valorDocumento : Math.abs(d.valorLiquido || 0);
      const categoriaSimples = translateExpenseType(d.tipoDespesa || "Despesa parlamentar");
      const rawUrl = d.urlDocumento ? d.urlDocumento.replace(/^http:\/\//i, "https://") : "";
      return {
        key: `${d.dataDocumento}-${idx}-${valor}`,
        data: d.dataDocumento ? d.dataDocumento.slice(0, 10) : `${d.ano}-${String(d.mes).padStart(2, "0")}`,
        categoriaSimples,
        categoriaOriginal: d.tipoDespesa,
        fornecedor: d.nomeFornecedor || "Fornecedor não informado",
        valor,
        urlNota: rawUrl,
      };
    });

    const totalRecente = despesas.reduce((acc, item) => acc + item.valor, 0);

    // Group summary by plain category
    const catMap = new Map<string, number>();
    for (const item of despesas) {
      catMap.set(item.categoriaSimples, (catMap.get(item.categoriaSimples) ?? 0) + item.valor);
    }
    const resumoCategorias = Array.from(catMap.entries())
      .map(([categoria, valor]) => ({ categoria, valor }))
      .sort((a, b) => b.valor - a.valor);

    return NextResponse.json({
      deputadoId: cleanId,
      quantidadeNotas: despesas.length,
      totalRecente,
      resumoCategorias,
      despesas,
      fonte: "Câmara dos Deputados — Cota para o Exercício da Atividade Parlamentar (CEAP)",
    });
  } catch {
    return NextResponse.json(
      { error: "Falha ao conectar com os Dados Abertos da Câmara." },
      { status: 502 }
    );
  }
}
