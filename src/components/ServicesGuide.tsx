"use client";

import { useState, useMemo } from "react";
import {
  Search,
  CheckCircle2,
  Circle,
  ExternalLink,
  ShieldCheck,
  AlertTriangle,
  ArrowLeft,
  Scale,
  Clock,
  BadgeCheck,
  ChevronRight,
} from "lucide-react";
import {
  CIVIC_SERVICES,
  CivicService,
  SPHERE_META,
  CATEGORY_META,
  ServiceSphere,
  ServiceCategory,
} from "@/lib/services-catalog";
import { StateInfo } from "@/lib/brazil";
import { SpeakButton } from "./SpeakButton";

interface ServicesGuideProps {
  stateInfo: StateInfo;
  cityName: string;
  initialQuery?: string;
  initialServiceId?: string | null;
  onGoToLai?: (preset?: string) => void;
}

export function ServicesGuide({
  stateInfo,
  cityName,
  initialQuery = "",
  initialServiceId = null,
  onGoToLai,
}: ServicesGuideProps) {
  const [query, setQuery] = useState(initialQuery);
  const [sphereFilter, setSphereFilter] = useState<ServiceSphere | "all">("all");
  const [catFilter, setCatFilter] = useState<ServiceCategory | "all">("all");
  const [selectedId, setSelectedId] = useState<string | null>(initialServiceId);
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});

  const selectedService: CivicService | null = useMemo(
    () => CIVIC_SERVICES.find((s) => s.id === selectedId) ?? null,
    [selectedId]
  );

  const filtered = useMemo(() => {
    const q = query
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    return CIVIC_SERVICES.filter((s) => {
      if (sphereFilter !== "all" && s.sphere !== sphereFilter) return false;
      if (catFilter !== "all" && s.category !== catFilter) return false;
      if (!q) return true;

      const haystack = `${s.title} ${s.shortTitle} ${s.plainSummary} ${s.keywords.join(" ")}`
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
      return haystack.includes(q);
    });
  }, [query, sphereFilter, catFilter]);

  const toggleDoc = (key: string) => {
    setCheckedDocs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Detail View
  if (selectedService) {
    const sphereMeta = SPHERE_META[selectedService.sphere];
    const links = selectedService.getLinks(stateInfo, cityName);
    const fullNarration = `${selectedService.title}. ${selectedService.plainSummary} Custo: ${selectedService.isFree}. Documentos necessários: ${selectedService.documentsNeeded.join(". ")}. Passo a passo: ${selectedService.steps.map((st, idx) => `Passo ${idx + 1}: ${st}`).join(" ")} ${selectedService.scamAlert}`;

    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setSelectedId(null)}
          className="inline-flex items-center gap-2 text-sm font-bold text-[var(--emerald)] hover:underline cursor-pointer py-1"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar para todos os serviços
        </button>

        <article className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5 sm:p-6 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${sphereMeta.badgeBg} ${sphereMeta.badgeText}`}
            >
              {sphereMeta.label}
            </span>
            <SpeakButton text={fullNarration} label="Ouvir passo a passo" />
          </div>

          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--ink)] leading-snug">
              {selectedService.title}
            </h2>
            <p className="text-base text-[var(--ink-muted)] leading-relaxed">
              {selectedService.plainSummary}
            </p>
          </div>

          {/* Quick facts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="hc-surface rounded-xl bg-[var(--emerald-soft)] p-3.5 flex items-start gap-2.5 border border-[var(--border)]">
              <BadgeCheck className="w-5 h-5 text-[var(--emerald)] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-[var(--emerald)]">
                  Quanto custa?
                </p>
                <p className="text-sm font-semibold text-[var(--ink)]">{selectedService.isFree}</p>
              </div>
            </div>
            <div className="hc-surface rounded-xl bg-[var(--surface-muted)] p-3.5 flex items-start gap-2.5 border border-[var(--border)]">
              <Clock className="w-5 h-5 text-[var(--ink-muted)] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-[var(--ink-muted)]">
                  Tempo médio
                </p>
                <p className="text-sm font-semibold text-[var(--ink)]">
                  {selectedService.estimatedTime}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive checklist */}
          <section className="space-y-2.5">
            <h3 className="text-base font-extrabold text-[var(--ink)]">
              1. Antes de começar, separe (toque para marcar):
            </h3>
            <div className="space-y-2">
              {selectedService.documentsNeeded.map((doc, idx) => {
                const key = `${selectedService.id}-${idx}`;
                const checked = Boolean(checkedDocs[key]);
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => toggleDoc(key)}
                    className={`w-full text-left flex items-start gap-3 p-3.5 rounded-xl border transition cursor-pointer ${
                      checked
                        ? "bg-[var(--emerald-soft)] border-[var(--emerald)]"
                        : "bg-[var(--surface)] border-[var(--border)] hover:bg-[var(--surface-muted)]"
                    }`}
                  >
                    {checked ? (
                      <CheckCircle2 className="w-5 h-5 text-[var(--emerald)] shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-5 h-5 text-[var(--ink-muted)] shrink-0 mt-0.5" />
                    )}
                    <span
                      className={`text-sm font-medium ${
                        checked ? "line-through text-[var(--ink-muted)]" : "text-[var(--ink)]"
                      }`}
                    >
                      {doc}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Steps */}
          <section className="space-y-2.5">
            <h3 className="text-base font-extrabold text-[var(--ink)]">
              2. Passo a passo simples:
            </h3>
            <ol className="space-y-2.5">
              {selectedService.steps.map((step, idx) => (
                <li
                  key={idx}
                  className="hc-surface flex items-start gap-3 p-3.5 rounded-xl bg-[var(--surface-muted)] border border-[var(--border)]"
                >
                  <span className="w-7 h-7 rounded-full bg-[var(--emerald)] text-white hc-invert-btn font-extrabold text-sm flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <p className="text-sm sm:text-base text-[var(--ink)] leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Anti-scam alert */}
          <div className="rounded-xl bg-[var(--gold-soft)] border border-[#E5C158] p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[#92400E] shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="text-xs font-extrabold uppercase tracking-wide text-[#92400E]">
                Cuidado com golpes
              </p>
              <p className="text-sm text-[#451A03] dark:text-[var(--ink)]">
                {selectedService.scamAlert}
              </p>
            </div>
          </div>

          {/* Official links */}
          <section className="space-y-2.5 pt-1">
            <h3 className="text-base font-extrabold text-[var(--ink)] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[var(--emerald)]" />
              3. Canais oficiais verificados ({cityName} / {stateInfo.uf}):
            </h3>
            <div className="grid grid-cols-1 gap-2.5">
              {links.map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-between gap-3 p-4 rounded-xl font-bold transition ${
                    idx === 0
                      ? "bg-[var(--emerald)] text-white hover:bg-[var(--emerald-dark)] hc-invert-btn shadow-sm"
                      : "bg-[var(--surface)] text-[var(--ink)] border-2 border-[var(--border)] hover:border-[var(--emerald)]"
                  }`}
                >
                  <div>
                    <div className="text-base">{link.label}</div>
                    <div
                      className={`text-xs font-medium mt-0.5 ${
                        idx === 0 ? "text-emerald-100" : "text-[var(--ink-muted)]"
                      }`}
                    >
                      Endereço oficial: {link.officialDomain}
                    </div>
                  </div>
                  <ExternalLink className="w-5 h-5 shrink-0" />
                </a>
              ))}
            </div>
          </section>

          {/* Legal basis + LAI shortcut */}
          <div className="pt-3 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2 text-xs text-[var(--ink-muted)]">
              <Scale className="w-4 h-4 shrink-0 mt-0.5 text-[var(--emerald)]" />
              <span>
                <strong>Seu direito na lei:</strong> {selectedService.legalBasis}
              </span>
            </div>
            {onGoToLai && (
              <button
                type="button"
                onClick={() => onGoToLai(selectedService.shortTitle)}
                className="text-xs font-bold text-[var(--emerald)] underline underline-offset-2 shrink-0 cursor-pointer text-left"
              >
                Não resolveu? Fazer pedido oficial (LAI) →
              </button>
            )}
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-xl font-extrabold text-[var(--ink)]">
              Preciso resolver algo
            </h2>
            <p className="text-sm text-[var(--ink-muted)] mt-0.5">
              Guias em português simples para documentos, saúde, benefícios, prefeitura e direitos em{" "}
              <strong>
                {cityName} ({stateInfo.uf})
              </strong>
              .
            </p>
          </div>
          <SpeakButton
            compact
            text={`Aqui você encontra passo a passo em português simples para resolver serviços da Prefeitura de ${cityName}, do Governo de ${stateInfo.name} e do Governo Federal. Digite o que você precisa na caixa de busca ou escolha uma opção abaixo.`}
          />
        </div>

        {/* Search box */}
        <div className="relative">
          <Search className="w-5 h-5 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Digite o que precisa: RG, SUS, buraco na rua, INSS, advogado..."
            aria-label="Buscar serviço público"
            className="w-full pl-11 pr-4 py-3.5 rounded-xl border-2 border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] placeholder:text-[var(--ink-muted)] text-base font-medium focus:border-[var(--emerald)] focus:bg-[var(--surface)] transition"
          />
        </div>

        {/* Sphere filter */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por esfera do governo">
          {(
            [
              { id: "all", label: "Todos os governos" },
              { id: "municipio", label: "Município" },
              { id: "estado", label: "Estado" },
              { id: "federal", label: "Governo Federal" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSphereFilter(item.id)}
              className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer ${
                sphereFilter === item.id
                  ? "bg-[var(--emerald)] text-white hc-invert-btn"
                  : "bg-[var(--surface-muted)] text-[var(--ink)] border border-[var(--border)] hover:border-[var(--emerald)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Category pills */}
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
          <button
            type="button"
            onClick={() => setCatFilter("all")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 cursor-pointer border ${
              catFilter === "all"
                ? "bg-[var(--ink)] text-white border-[var(--ink)]"
                : "bg-[var(--surface)] text-[var(--ink-muted)] border-[var(--border)]"
            }`}
          >
            Todos os temas
          </button>
          {(Object.keys(CATEGORY_META) as ServiceCategory[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCatFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 cursor-pointer border ${
                catFilter === cat
                  ? "bg-[var(--ink)] text-white border-[var(--ink)]"
                  : "bg-[var(--surface)] text-[var(--ink-muted)] border-[var(--border)]"
              }`}
            >
              {CATEGORY_META[cat].label}
            </button>
          ))}
        </div>
      </div>

      {/* Results list */}
      {filtered.length === 0 ? (
        <div className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6 text-center space-y-3">
          <p className="font-bold text-[var(--ink)]">
            Não achamos um guia pronto para &ldquo;{query}&rdquo;.
          </p>
          <p className="text-sm text-[var(--ink-muted)]">
            Você pode limpar a busca ou criar um Pedido Oficial de Informação (LAI) perguntando direto para a Prefeitura, Estado ou Governo Federal.
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSphereFilter("all");
                setCatFilter("all");
              }}
              className="px-4 py-2.5 rounded-xl border border-[var(--border)] font-bold text-sm cursor-pointer"
            >
              Ver todos os guias
            </button>
            {onGoToLai && (
              <button
                type="button"
                onClick={() => onGoToLai(query)}
                className="px-4 py-2.5 rounded-xl bg-[var(--emerald)] text-white hc-invert-btn font-bold text-sm cursor-pointer"
              >
                Perguntar pela Lei de Acesso (LAI)
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {filtered.map((service) => {
            const sphereMeta = SPHERE_META[service.sphere];
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setSelectedId(service.id)}
                className="hc-card text-left w-full rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--emerald)] p-4 sm:p-5 shadow-xs transition flex items-start justify-between gap-3 cursor-pointer group"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${sphereMeta.badgeBg} ${sphereMeta.badgeText}`}
                    >
                      {sphereMeta.short}
                    </span>
                    <span className="text-xs font-semibold text-[var(--emerald)]">
                      {service.isFree}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-[var(--ink)] group-hover:text-[var(--emerald)] transition">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-muted)] line-clamp-2">
                    {service.plainSummary}
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-[var(--ink-muted)] group-hover:text-[var(--emerald)] shrink-0 mt-1" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
