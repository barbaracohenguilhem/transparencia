import { NextRequest, NextResponse } from "next/server";
import { translateBudgetFunction } from "@/lib/siconfi-dictionary";
import { formatBRLCompact } from "@/lib/format";

interface SiconfiRow {
  exercicio: number;
  instituicao: string;
  cod_ibge: number;
  uf: string;
  coluna: string;
  cod_conta: string;
  conta: string;
  valor: number;
  populacao: number;
}

async function fetchSiconfiYear(enteId: string, year: number): Promise<SiconfiRow[]> {
  const url = `https://apidatalake.tesouro.gov.br/ords/siconfi/tt/dca?an_exercicio=${year}&no_anexo=DCA-Anexo%20I-E&id_ente=${encodeURIComponent(
    enteId
  )}`;
  const res = await fetch(url, {
    headers: { Accept: "application/json", "User-Agent": "CidadaoClaro/1.0" },
    next: { revalidate: 21600 },
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) return [];
  const json = await res.json();
  return Array.isArray(json.items) ? json.items : [];
}

export async function GET(req: NextRequest) {
  const enteId = (req.nextUrl.searchParams.get("enteId") ?? "3550308").replace(/\D/g, "");
  const scope = req.nextUrl.searchParams.get("scope") === "state" ? "state" : "city";

  if (!enteId) {
    return NextResponse.json({ error: "Código IBGE inválido." }, { status: 400 });
  }

  try {
    let rows: SiconfiRow[] = [];
    let chosenYear = 2025;

    for (const year of [2025, 2024, 2023]) {
      const candidate = await fetchSiconfiYear(enteId, year);
      if (candidate.length > 0) {
        rows = candidate;
        chosenYear = year;
        break;
      }
    }

    if (rows.length === 0) {
      return NextResponse.json(
        {
          error:
            "O Tesouro Nacional ainda não recebeu a prestação de contas anual deste ente. Você pode pedir esses dados direto pela aba Pedir (LAI).",
          empty: true,
        },
        { status: 404 }
      );
    }

    const first = rows[0];
    const institution =
      first.instituicao || (scope === "state" ? "Governo Estadual" : "Prefeitura Municipal");
    const population = Number(first.populacao) || 0;

    const paidRows = rows.filter((r) => r.coluna === "Despesas Pagas");
    const committedRows = rows.filter((r) => r.coluna === "Despesas Empenhadas");
    const liquidatedRows = rows.filter((r) => r.coluna === "Despesas Liquidadas");

    const findTotal = (list: SiconfiRow[]) =>
      list.find((r) => r.conta.toLowerCase().includes("exceto intra"))?.valor ??
      list
        .filter((r) => /^\d{2}\s*-/.test(r.conta))
        .reduce((acc, r) => acc + (Number(r.valor) || 0), 0);

    const totalPaidRaw = findTotal(paidRows);
    const totalCommitted = findTotal(committedRows);
    const totalLiquidated = findTotal(liquidatedRows);
    const primaryRows = totalPaidRaw > 0 ? paidRows : committedRows;
    const totalPrimary = totalPaidRaw > 0 ? totalPaidRaw : totalCommitted;

    const committedByCode = new Map<string, number>();
    for (const r of committedRows) {
      const match = r.conta.match(/^(\d{2})\s*-\s*(.+)$/);
      if (match) {
        committedByCode.set(match[1], Number(r.valor) || 0);
      }
    }

    const subMap = new Map<string, Array<{ name: string; value: number }>>();
    for (const r of primaryRows) {
      const subMatch = r.conta.match(/^(\d{2})\.(\d{3})\s*-\s*(.+)$/);
      if (subMatch && Number(r.valor) > 0) {
        const parentCode = subMatch[1];
        const list = subMap.get(parentCode) ?? [];
        list.push({ name: subMatch[3].trim(), value: Number(r.valor) });
        subMap.set(parentCode, list);
      }
    }

    const areas = [];
    for (const r of primaryRows) {
      const match = r.conta.match(/^(\d{2})\s*-\s*(.+)$/);
      if (!match) continue;
      const code = match[1];
      const val = Number(r.valor) || 0;
      if (val <= 0) continue;

      const translated = translateBudgetFunction(code, r.conta);
      const subAreas = (subMap.get(code) ?? [])
        .sort((a, b) => b.value - a.value)
        .slice(0, 5);

      areas.push({
        code,
        originalName: match[2].trim(),
        plainTitle: translated.plainTitle,
        everydayMeaning: translated.everydayMeaning,
        emoji: translated.emoji,
        colorClass: translated.colorClass,
        paid: val,
        committed: committedByCode.get(code) ?? val,
        sharePercent: totalPrimary > 0 ? (val / totalPrimary) * 100 : 0,
        perCapita: population > 0 ? val / population : 0,
        subAreas,
      });
    }

    areas.sort((a, b) => b.paid - a.paid);

    const top3 = areas.slice(0, 3).map((a) => a.plainTitle.split(" (")[0]);
    const health = areas.find((a) => a.code === "10");
    const education = areas.find((a) => a.code === "12");
    const perCapitaTotal = population > 0 ? totalPrimary / population : 0;

    const plainSummaryParts = [
      `Em ${chosenYear}, ${institution} pagou ${formatBRLCompact(totalPrimary)} em despesas públicas.`,
    ];
    if (perCapitaTotal > 0) {
      plainSummaryParts.push(
        `Isso equivale a cerca de ${formatBRLCompact(perCapitaTotal)} por morador no ano.`
      );
    }
    if (top3.length >= 2) {
      plainSummaryParts.push(`As áreas que mais receberam recursos foram: ${top3.join(", ")}.`);
    }
    if (health && education) {
      plainSummaryParts.push(
        `Saúde recebeu ${health.sharePercent.toFixed(1).replace(".", ",")}% e Educação recebeu ${education.sharePercent.toFixed(1).replace(".", ",")}% do total.`
      );
    }

    return NextResponse.json({
      year: chosenYear,
      institution,
      uf: first.uf,
      enteId: Number(enteId),
      scope,
      population,
      totalPaid: totalPrimary,
      totalCommitted,
      totalLiquidated,
      perCapitaTotal,
      plainSummary: plainSummaryParts.join(" "),
      areas,
      source: "Tesouro Nacional (SICONFI — DCA Anexo I-E)",
      sourceUrl: "https://siconfi.tesouro.gov.br/",
    });
  } catch {
    return NextResponse.json(
      { error: "O sistema do Tesouro Nacional demorou para responder. Tente novamente em alguns segundos." },
      { status: 504 }
    );
  }
}
