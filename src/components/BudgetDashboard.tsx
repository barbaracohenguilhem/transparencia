"use client";

import { useState, useEffect } from "react";
import {
  Building2,
  Landmark,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Loader2,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import { StateInfo } from "@/lib/brazil";
import { formatBRLCompact, formatBRL, formatNumberBR } from "@/lib/format";
import { SelectedLocation } from "./LocationModal";
import { SpeakButton } from "./SpeakButton";

interface BudgetArea {
  code: string;
  originalName: string;
  plainTitle: string;
  everydayMeaning: string;
  emoji: string;
  colorClass: string;
  paid: number;
  committed: number;
  sharePercent: number;
  perCapita: number;
  subAreas: Array<{ name: string; value: number }>;
}

interface BudgetResponse {
  year: number;
  institution: string;
  uf: string;
  enteId: number;
  scope: "city" | "state";
  population: number;
  totalPaid: number;
  totalCommitted: number;
  totalLiquidated: number;
  perCapitaTotal: number;
  plainSummary: string;
  areas: BudgetArea[];
  source: string;
  sourceUrl: string;
}

interface BudgetDashboardProps {
  location: SelectedLocation;
  stateInfo: StateInfo;
  onChangeLocation: () => void;
  onGoToLai: (topic?: string) => void;
}

export function BudgetDashboard({
  location,
  stateInfo,
  onChangeLocation,
  onGoToLai,
}: BudgetDashboardProps) {
  const [scope, setScope] = useState<"city" | "state">("city");
  const [data, setData] = useState<BudgetResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedCode, setExpandedCode] = useState<string | null>(null);
  const [showAllAreas, setShowAllAreas] = useState(false);
  const [showExplainer, setShowExplainer] = useState(false);

  const enteId = scope === "city" ? location.cityIbgeId : location.stateIbgeId;

  const loadData = () => {
    setLoading(true);
    setError("");
    setExpandedCode(null);
    fetch(`/api/orcamento?enteId=${enteId}&scope=${scope}`)
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Falha ao consultar o Tesouro Nacional.");
        setData(json);
      })
      .catch((err: Error) => {
        setData(null);
        setError(err.message);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    setExpandedCode(null);

    fetch(`/api/orcamento?enteId=${enteId}&scope=${scope}`)
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Falha ao consultar o Tesouro Nacional.");
        if (active) setData(json);
      })
      .catch((err: Error) => {
        if (active) {
          setData(null);
          setError(err.message);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [enteId, scope]);

  const visibleAreas = data
    ? showAllAreas
      ? data.areas
      : data.areas.slice(0, 7)
    : [];

  return (
    <div className="space-y-4">
      {/* Header & Sphere Switch */}
      <section className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[var(--emerald)]">
              Dados Oficiais ao Vivo • Tesouro Nacional (SICONFI)
            </span>
            <h2 className="text-xl font-extrabold text-[var(--ink)] mt-0.5">
              Para onde vai o dinheiro público?
            </h2>
          </div>
          <button
            type="button"
            onClick={onChangeLocation}
            className="text-xs font-bold text-[var(--emerald)] underline underline-offset-2 cursor-pointer"
          >
            Trocar cidade
          </button>
        </div>

        {/* Toggle City vs State */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[var(--surface-muted)] border border-[var(--border)]">
          <button
            type="button"
            onClick={() => setScope("city")}
            className={`py-3 px-3 rounded-lg text-sm font-extrabold flex items-center justify-center gap-2 transition cursor-pointer ${
              scope === "city"
                ? "bg-[var(--emerald)] text-white hc-invert-btn shadow-xs"
                : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            <Building2 className="w-4 h-4 shrink-0" />
            <span className="truncate">Prefeitura ({location.city})</span>
          </button>
          <button
            type="button"
            onClick={() => setScope("state")}
            className={`py-3 px-3 rounded-lg text-sm font-extrabold flex items-center justify-center gap-2 transition cursor-pointer ${
              scope === "state"
                ? "bg-[var(--emerald)] text-white hc-invert-btn shadow-xs"
                : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            <Landmark className="w-4 h-4 shrink-0" />
            <span className="truncate">Estado ({stateInfo.uf})</span>
          </button>
        </div>
      </section>

      {/* Loading */}
      {loading && (
        <div className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-8 text-center space-y-3">
          <Loader2 className="w-8 h-8 animate-spin text-[var(--emerald)] mx-auto" />
          <p className="font-bold text-[var(--ink)]">
            Consultando prestação de contas oficial no Tesouro Nacional...
          </p>
          <p className="text-xs text-[var(--ink-muted)]">
            Buscando dados reais e traduzindo do economês para português simples.
          </p>
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6 space-y-3">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-[#B54708] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="font-extrabold text-[var(--ink)]">
                Não foi possível carregar este orçamento agora
              </h3>
              <p className="text-sm text-[var(--ink-muted)]">{error}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={loadData}
              className="px-4 py-2.5 rounded-xl bg-[var(--emerald)] text-white hc-invert-btn font-bold text-sm flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              Tentar novamente
            </button>
            <button
              type="button"
              onClick={() => onGoToLai(`Prestação de contas de ${location.city}`)}
              className="px-4 py-2.5 rounded-xl border border-[var(--border)] font-bold text-sm cursor-pointer"
            >
              Pedir dados via LAI
            </button>
          </div>
        </div>
      )}

      {/* Loaded Live Budget */}
      {!loading && data && (
        <>
          {/* Summary Hero Card */}
          <section className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-[var(--ink-muted)]">
                  {data.institution} • Ano {data.year}
                </p>
                <p className="text-3xl sm:text-4xl font-black text-[var(--emerald)] tracking-tight mt-1">
                  {formatBRLCompact(data.totalPaid)}
                </p>
                <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                  Total pago no ano ({formatBRL(data.totalPaid)})
                </p>
              </div>
              <SpeakButton text={data.plainSummary} label="Ouvir resumo" />
            </div>

            {/* Per-capita highlight */}
            {data.population > 0 && (
              <div className="grid grid-cols-2 gap-3">
                <div className="hc-surface rounded-xl bg-[var(--emerald-soft)] border border-[var(--border)] p-3.5">
                  <p className="text-xs font-bold text-[var(--emerald)]">Valor por morador</p>
                  <p className="text-xl font-black text-[var(--ink)] mt-0.5">
                    {formatBRL(data.perCapitaTotal)}
                  </p>
                  <p className="text-[11px] text-[var(--ink-muted)]">por pessoa no ano</p>
                </div>
                <div className="hc-surface rounded-xl bg-[var(--surface-muted)] border border-[var(--border)] p-3.5">
                  <p className="text-xs font-bold text-[var(--ink-muted)]">População oficial</p>
                  <p className="text-xl font-black text-[var(--ink)] mt-0.5">
                    {formatNumberBR(data.population)}
                  </p>
                  <p className="text-[11px] text-[var(--ink-muted)]">moradores (IBGE/SICONFI)</p>
                </div>
              </div>
            )}

            {/* Plain-Portuguese translation */}
            <div className="hc-surface rounded-xl bg-[var(--surface-muted)] border border-[var(--border)] p-4">
              <p className="text-xs font-extrabold uppercase tracking-wide text-[var(--ink-muted)] mb-1">
                Resumo em português simples
              </p>
              <p className="text-sm sm:text-base text-[var(--ink)] leading-relaxed">
                {data.plainSummary}
              </p>
            </div>

            {/* Explainer toggle */}
            <button
              type="button"
              onClick={() => setShowExplainer((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--emerald)] cursor-pointer hover:underline"
            >
              <HelpCircle className="w-4 h-4" />
              {showExplainer
                ? "Esconder explicação"
                : "O que é Empenhado, Liquidado e Pago?"}
            </button>

            {showExplainer && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="hc-surface p-3 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
                  <p className="font-extrabold text-[var(--ink)]">1. Empenhado (Reservado)</p>
                  <p className="text-sm font-black text-[var(--emerald)] mt-0.5">
                    {formatBRLCompact(data.totalCommitted)}
                  </p>
                  <p className="text-[var(--ink-muted)] mt-1">
                    Dinheiro separado para pagar obras e serviços contratados.
                  </p>
                </div>
                <div className="hc-surface p-3 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
                  <p className="font-extrabold text-[var(--ink)]">2. Liquidado (Entregue)</p>
                  <p className="text-sm font-black text-[var(--emerald)] mt-0.5">
                    {formatBRLCompact(data.totalLiquidated)}
                  </p>
                  <p className="text-[var(--ink-muted)] mt-1">
                    O serviço ou produto já foi entregue e conferido pelo órgão.
                  </p>
                </div>
                <div className="hc-surface p-3 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
                  <p className="font-extrabold text-[var(--ink)]">3. Pago (Saiu da conta)</p>
                  <p className="text-sm font-black text-[var(--emerald)] mt-0.5">
                    {formatBRLCompact(data.totalPaid)}
                  </p>
                  <p className="text-[var(--ink-muted)] mt-1">
                    Valor que já foi transferido de fato para empresas e servidores.
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* Breakdown by Area */}
          <section className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5 space-y-4">
            <div>
              <h3 className="text-lg font-extrabold text-[var(--ink)]">
                Quanto foi para cada área
              </h3>
              <p className="text-xs sm:text-sm text-[var(--ink-muted)]">
                Toque em qualquer área para entender onde o dinheiro é usado no dia a dia.
              </p>
            </div>

            <div className="space-y-3">
              {visibleAreas.map((area) => {
                const isOpen = expandedCode === area.code;
                const widthPct = Math.max(4, Math.min(100, area.sharePercent));
                return (
                  <div
                    key={area.code}
                    className="hc-surface rounded-xl border border-[var(--border)] bg-[var(--bg)] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedCode(isOpen ? null : area.code)}
                      className="w-full text-left p-4 space-y-2 cursor-pointer hover:bg-[var(--surface-muted)] transition"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-xl shrink-0" aria-hidden="true">
                            {area.emoji}
                          </span>
                          <span className="font-extrabold text-sm sm:text-base text-[var(--ink)] leading-snug">
                            {area.plainTitle}
                          </span>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="font-black text-sm sm:text-base text-[var(--ink)]">
                            {formatBRLCompact(area.paid)}
                          </div>
                          <div className="text-xs font-bold text-[var(--emerald)]">
                            {area.sharePercent.toFixed(1).replace(".", ",")}%
                          </div>
                        </div>
                      </div>

                      {/* Progress bar */}
                      <div className="w-full h-2.5 rounded-full bg-[var(--border)] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${area.colorClass}`}
                          style={{ width: `${widthPct}%` }}
                        />
                      </div>

                      <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
                        <span>
                          {area.perCapita > 0
                            ? `${formatBRL(area.perCapita)} por morador no ano`
                            : `Código oficial: ${area.code} - ${area.originalName}`}
                        </span>
                        <span className="inline-flex items-center gap-0.5 font-bold text-[var(--emerald)]">
                          {isOpen ? "Menos" : "Detalhar"}
                          {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                        </span>
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-4 pb-4 pt-2 border-t border-[var(--border)] bg-[var(--surface)] space-y-3">
                        <p className="text-sm text-[var(--ink)] leading-relaxed">
                          <strong>O que paga no dia a dia:</strong> {area.everydayMeaning}
                        </p>

                        {area.subAreas.length > 0 && (
                          <div className="space-y-1.5">
                            <p className="text-xs font-extrabold uppercase tracking-wide text-[var(--ink-muted)]">
                              Principais subáreas pagas:
                            </p>
                            <ul className="space-y-1">
                              {area.subAreas.map((sub, i) => (
                                <li
                                  key={i}
                                  className="flex items-center justify-between gap-2 text-xs sm:text-sm py-1 border-b border-[var(--border)] last:border-0"
                                >
                                  <span className="text-[var(--ink)]">{sub.name}</span>
                                  <span className="font-bold text-[var(--ink)] shrink-0">
                                    {formatBRLCompact(sub.value)}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <SpeakButton
                            compact
                            text={`${area.plainTitle}. Em ${data.year}, foram pagos ${formatBRLCompact(area.paid)}, o que representa ${area.sharePercent.toFixed(1).replace(".", ",")} por cento do total. ${area.everydayMeaning}`}
                          />
                          <button
                            type="button"
                            onClick={() =>
                              onGoToLai(`Gastos em ${area.originalName} (${data.institution})`)
                            }
                            className="text-xs font-bold text-[var(--emerald)] underline cursor-pointer"
                          >
                            Pedir detalhes desses contratos (LAI) →
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {data.areas.length > 7 && (
              <button
                type="button"
                onClick={() => setShowAllAreas((v) => !v)}
                className="w-full py-3 rounded-xl border-2 border-[var(--border)] hover:border-[var(--emerald)] font-bold text-sm text-[var(--ink)] cursor-pointer transition"
              >
                {showAllAreas
                  ? "Mostrar apenas as principais áreas"
                  : `Ver todas as ${data.areas.length} áreas do orçamento`}
              </button>
            )}
          </section>

          {/* Direct Official Portals */}
          <section className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5 space-y-3">
            <h3 className="text-base font-extrabold text-[var(--ink)]">
              Quer ir ainda mais fundo nos Portais Oficiais?
            </h3>
            <p className="text-xs sm:text-sm text-[var(--ink-muted)]">
              Fonte dos números acima: <strong>{data.source}</strong>. Para pesquisar notas fiscais
              e contratos individuais:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={stateInfo.transparencyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 p-3.5 rounded-xl border border-[var(--border)] hover:border-[var(--emerald)] bg-[var(--bg)] text-sm font-bold text-[var(--ink)]"
              >
                <span>Transparência de {stateInfo.name}</span>
                <ExternalLink className="w-4 h-4 text-[var(--emerald)] shrink-0" />
              </a>
              <a
                href="https://portaldatransparencia.gov.br/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 p-3.5 rounded-xl border border-[var(--border)] hover:border-[var(--emerald)] bg-[var(--bg)] text-sm font-bold text-[var(--ink)]"
              >
                <span>Portal da Transparência Federal</span>
                <ExternalLink className="w-4 h-4 text-[var(--emerald)] shrink-0" />
              </a>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
