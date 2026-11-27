import { NextRequest, NextResponse } from "next/server";
import { translateBudgetFunction } from "@/lib/brazil";

interface SiconfiItem {
  exercicio: number;
  instituicao: string;
  cod_ibge: number;
  uf: string;
  populacao: number;
  coluna: string;
  cod_conta: string;
  conta: string;
  valor: number;
}

async function fetchSiconfiAnexo(year: number, anexo: string, enteId: string): Promise<SiconfiItem[]> {
  const url = `https://apidatalake.tesouro.gov.br/ords/siconfi/tt/dca?an_exercicio=${year}&no_anexo=${encodeURIComponent(anexo)}&id_ente=${encodeURIComponent(enteId)}`;
  const res = await fetch(url, {
    headers: { Accept: "application/json", "User-Agent": "CidadaoClaro/1.0" },
    signal: AbortSignal.timeout(12000),
    next: { revalidate: 43200 },
  });
  if (!res.ok) return [];
  const json = await res.json();
  return Array.isArray(json.items) ? json.items : [];
}

export async function GET(request: NextRequest) {
  const enteId = (request.nextUrl.searchParams.get("enteId") ?? "3550308").replace(/\D/g, "");
  if (!enteId) {
    return NextResponse.json({ error: "Código IBGE do ente inválido." }, { status: 400 });
  }

  // Try latest complete fiscal years (2025 -> 2024 -> 2023)
  let despesasItems: SiconfiItem[] = [];
  let chosenYear = 2025;

  for (const year of [2025, 2024, 2023]) {
    try {
      const items = await fetchSiconfiAnexo(year, "DCA-Anexo I-E", enteId);
      if (items.length > 0) {
        despesasItems = items;
        chosenYear = year;
        break;
      }
    } catch {
      // Try prior year
    }
  }

  if (despesasItems.length === 0) {
    return NextResponse.json(
      {
        error:
          "O Tesouro Nacional ainda não recebeu o balanço anual recente deste município. Você pode consultar os dados do Estado ou abrir o portal oficial.",
      },
      { status: 404 }
    );
  }

  // Fetch revenues for the same year in parallel/follow-up
  let receitasItems: SiconfiItem[] = [];
  try {
    receitasItems = await fetchSiconfiAnexo(chosenYear, "DCA-Anexo I-C", enteId);
  } catch {
    receitasItems = [];
  }

  const sample = despesasItems[0];
  const populacao = sample.populacao || 0;

  // Prefer "Despesas Pagas"; fallback to "Despesas Liquidadas" or "Despesas Empenhadas"
  const preferredCols = ["Despesas Pagas", "Despesas Liquidadas", "Despesas Empenhadas"];
  let chosenCol = preferredCols.find((col) =>
    despesasItems.some((item) => item.coluna === col && /^(\d{2}) - (.+)$/.test(item.conta))
  );
  if (!chosenCol) chosenCol = "Despesas Empenhadas";

  const filtered = despesasItems.filter((i) => i.coluna === chosenCol);
  const empenhadasTotalRow = despesasItems.find(
    (i) => i.coluna === "Despesas Empenhadas" && i.conta.toLowerCase().includes("exceto intraorçament")
  );
  const chosenTotalRow = filtered.find((i) => i.conta.toLowerCase().includes("exceto intraorçament"));

  const areaMap = new Map<string, { code: string; rawName: string; valor: number }>();
  for (const item of filtered) {
    const match = item.conta.match(/^(\d{2}) - (.+)$/);
    if (!match) continue;
    const [, code, rawName] = match;
    if (item.valor > 0) {
      areaMap.set(code, { code, rawName: rawName.trim(), valor: item.valor });
    }
  }

  const sumAreas = Array.from(areaMap.values()).reduce((acc, a) => acc + a.valor, 0);
  const totalPago = chosenTotalRow?.valor || sumAreas;
  const totalEmpenhado = empenhadasTotalRow?.valor || totalPago;

  const areas = Array.from(areaMap.values())
    .sort((a, b) => b.valor - a.valor)
    .map((a) => {
      const info = translateBudgetFunction(a.code, a.rawName);
      return {
        code: a.code,
        label: info.label,
        rawName: a.rawName,
        plainDesc: info.plainDesc,
        color: info.color,
        valor: a.valor,
        percent: totalPago > 0 ? Number(((a.valor / totalPago) * 100).toFixed(1)) : 0,
        perCapita: populacao > 0 ? Math.round(a.valor / populacao) : 0,
      };
    });

  // Parse main revenue sources from DCA-Anexo I-C
  const revBruta = receitasItems.filter((i) => i.coluna === "Receitas Brutas Realizadas");
  const totalArrecadadoRow = revBruta.find(
    (i) => i.cod_conta === "ReceitasExcetoIntraOrcamentarias" || i.conta.includes("RECEITAS (EXCETO")
  );
  const impostosRow = revBruta.find((i) => i.cod_conta === "RO1.1.0.0.00.0.0");
  const transferenciasRow = revBruta.find((i) => i.cod_conta === "RO1.7.0.0.00.0.0");
  const totalArrecadado = totalArrecadadoRow?.valor || 0;

  const fontesReceita = [];
  if (impostosRow && impostosRow.valor > 0) {
    fontesReceita.push({
      label: "Impostos e taxas locais",
      plainDesc:
        enteId.length === 2
          ? "Dinheiro recolhido no estado, como ICMS (sobre produtos) e IPVA (de veículos)."
          : "Dinheiro recolhido na cidade, como IPTU (de imóveis), ISS (de serviços) e ITBI.",
      valor: impostosRow.valor,
      percent: totalArrecadado > 0 ? Number(((impostosRow.valor / totalArrecadado) * 100).toFixed(1)) : 0,
    });
  }
  if (transferenciasRow && transferenciasRow.valor > 0) {
    fontesReceita.push({
      label: "Repasses de outros governos",
      plainDesc:
        "Verbas obrigatórias enviadas pelo Governo Federal ou Estadual (como SUS, FUNDEB da educação e repasses constitucionais).",
      valor: transferenciasRow.valor,
      percent: totalArrecadado > 0 ? Number(((transferenciasRow.valor / totalArrecadado) * 100).toFixed(1)) : 0,
    });
  }
  if (totalArrecadado > 0 && fontesReceita.length > 0) {
    const accounted = fontesReceita.reduce((acc, f) => acc + f.valor, 0);
    const other = Math.max(0, totalArrecadado - accounted);
    if (other > totalArrecadado * 0.02) {
      fontesReceita.push({
        label: "Outras receitas",
        plainDesc: "Contribuições, multas, aluguéis de imóveis públicos, convênios e operações financeiras.",
        valor: other,
        percent: Number(((other / totalArrecadado) * 100).toFixed(1)),
      });
    }
  }

  return NextResponse.json({
    enteId,
    instituicao: sample.instituicao,
    uf: sample.uf,
    exercicio: chosenYear,
    colunaUsada: chosenCol,
    populacao,
    totalPago,
    totalEmpenhado,
    totalArrecadado,
    perCapitaPago: populacao > 0 ? Math.round(totalPago / populacao) : 0,
    areas,
    fontesReceita,
    fonte: "Tesouro Nacional (SICONFI / Ministério da Fazenda)",
  });
}
