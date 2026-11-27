"use client";

import { useState, useMemo, useEffect } from "react";
import {
  Search,
  ArrowLeft,
  ExternalLink,
  ShieldAlert,
  Scale,
  CheckSquare,
  Square,
  Clock,
  BadgeCheck,
  ChevronRight,
  Mic,
} from "lucide-react";
import { StateInfo } from "@/lib/brazil";
import {
  CIVIC_SERVICES,
  CivicService,
  ServiceCategory,
  ServiceSphere,
  SPHERE_META,
  CATEGORY_META,
} from "@/lib/services-catalog";
import { normalizeText } from "@/lib/format";
import { SelectedLocation } from "./LocationModal";
import { SpeakButton } from "./SpeakButton";

interface ServicesGuideProps {
  location: SelectedLocation;
  stateInfo: StateInfo;
  initialQuery?: string;
  initialCategory?: ServiceCategory | "todos";
  initialServiceId?: string | null;
  onClearInitialService?: () => void;
  onGoToLai: (topic?: string) => void;
}

export function ServicesGuide({
  location,
  stateInfo,
  initialQuery = "",
  initialCategory = "todos",
  initialServiceId = null,
  onClearInitialService,
  onGoToLai,
}: ServicesGuideProps) {
  const [query, setQuery] = useState(initialQuery);
  const [sphereFilter, setSphereFilter] = useState<ServiceSphere | "todos">("todos");
  const [catFilter, setCatFilter] = useState<ServiceCategory | "todos">(initialCategory);
  const [selectedService, setSelectedService] = useState<CivicService | null>(null);
  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({});
  const [listening, setListening] = useState(false);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    setCatFilter(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    if (initialServiceId) {
      const found = CIVIC_SERVICES.find((s) => s.id === initialServiceId) ?? null;
      if (found) {
        setSelectedService(found);
        setCheckedDocs({});
        onClearInitialService?.();
      }
    }
  }, [initialServiceId, onClearInitialService]);

  const startVoiceSearch = () => {
    if (typeof window === "undefined") return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) return;
    try {
      const rec = new SR();
      rec.lang = "pt-BR";
      rec.interimResults = false;
      setListening(true);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      rec.onresult = (e: any) => {
        const transcript = e?.results?.[0]?.[0]?.transcript || "";
        if (transcript) setQuery(transcript);
        setListening(false);
      };
      rec.onerror = () => setListening(false);
      rec.onend = () => setListening(false);
      rec.start();
    } catch {
      setListening(false);
    }
  };

  const filtered = useMemo(() => {
    const q = normalizeText(query.trim());
    return CIVIC_SERVICES.filter((service) => {
      if (sphereFilter !== "todos" && service.sphere !== sphereFilter) return false;
      if (catFilter !== "todos" && service.category !== catFilter) return false;
      if (!q) return true;
      const haystack = normalizeText(
        `${service.title} ${service.shortTitle} ${service.plainSummary} ${service.keywords.join(" ")}`
      );
      return q.split(/\s+/).every((word) => haystack.includes(word));
    });
  }, [query, sphereFilter, catFilter]);

  if (selectedService) {
    const sphere = SPHERE_META[selectedService.sphere];
    const links = selectedService.getLinks(stateInfo, location.city);
    const checkedCount = Object.values(checkedDocs).filter(Boolean).length;

    const fullSpokenText = `${selectedService.title}. Responsável: ${sphere.label}. ${selectedService.plainSummary} O que separar antes: ${selectedService.documentsNeeded.join(
      ". "
    )}. Passo a passo: ${selectedService.steps
      .map((s, i) => `Passo ${i + 1}: ${s}`)
      .join(" ")}. ${selectedService.scamAlert}`;

    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setSelectedService(null)}
          className="inline-flex items-center gap-2 text-sm font-extrabold text-[var(--emerald)] hover:underline cursor-pointer py-1"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar para todos os serviços
        </button>

        <article className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5 sm:p-6 space-y-5">
          {/* Badges & Voice */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`px-3 py-1 rounded-full text-xs font-extrabold ${sphere.badgeBg} ${sphere.badgeText}`}
              >
                {sphere.label}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-[var(--emerald-soft)] text-[var(--emerald)] inline-flex items-center gap-1">
                <BadgeCheck className="w-3.5 h-3.5" />
                {selectedService.isFree}
              </span>
            </div>
            <SpeakButton text={fullSpokenText} label="Ouvir passo a passo" />
          </div>

          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-black text-[var(--ink)] leading-snug">
              {selectedService.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink)] leading-relaxed">
              {selectedService.plainSummary}
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--ink-muted)]">
              <Clock className="w-3.5 h-3.5" />
              {selectedService.estimatedTime}
            </p>
          </div>

          {/* Interactive Document Checklist */}
          <div className="hc-surface rounded-2xl bg-[var(--bg)] border border-[var(--border)] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm sm:text-base font-extrabold text-[var(--ink)]">
                1. Antes de começar, marque o que você já tem:
              </h3>
              <span className="text-xs font-extrabold text-[var(--emerald)]">
                {checkedCount}/{selectedService.documentsNeeded.length}
              </span>
            </div>
            <ul className="space-y-2">
              {selectedService.documentsNeeded.map((doc, idx) => {
                const isChecked = Boolean(checkedDocs[idx]);
                return (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() =>
                        setCheckedDocs((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                      className={`w-full text-left flex items-start gap-3 p-3 rounded-xl border transition cursor-pointer ${
                        isChecked
                          ? "bg-[var(--emerald-soft)] border-[var(--emerald)]"
                          : "bg-[var(--surface)] border-[var(--border)]"
                      }`}
                    >
                      {isChecked ? (
                        <CheckSquare className="w-5 h-5 text-[var(--emerald)] shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-5 h-5 text-[var(--ink-muted)] shrink-0 mt-0.5" />
                      )}
                      <span
                        className={`text-sm leading-snug ${
                          isChecked ? "line-through opacity-80" : "font-medium text-[var(--ink)]"
                        }`}
                      >
                        {doc}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Steps */}
          <div className="space-y-3">
            <h3 className="text-sm sm:text-base font-extrabold text-[var(--ink)]">
              2. Como fazer (passo a passo simples):
            </h3>
            <ol className="space-y-2.5">
              {selectedService.steps.map((step, idx) => (
                <li
                  key={idx}
                  className="hc-surface flex items-start gap-3 p-3.5 rounded-xl bg-[var(--surface-muted)] border border-[var(--border)]"
                >
                  <span className="w-7 h-7 rounded-full bg-[var(--emerald)] text-white hc-invert-btn font-black text-sm flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <p className="text-sm sm:text-base text-[var(--ink)] leading-relaxed pt-0.5">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Anti-Scam Alert */}
          <div className="rounded-2xl bg-[#FEF6DC] border border-[#F59E0B]/40 p-4 flex items-start gap-3 text-[#78350F]">
            <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 text-[#B45309]" />
            <div className="text-xs sm:text-sm leading-relaxed">
              <strong className="block font-extrabold mb-0.5">Proteja-se contra golpes:</strong>
              {selectedService.scamAlert}
            </div>
          </div>

          {/* Verified Official Links */}
          <div className="space-y-2.5 pt-1">
            <h3 className="text-sm font-extrabold text-[var(--ink)]">
              3. Canais oficiais verificados para {location.city} ({stateInfo.uf}):
            </h3>
            <div className="space-y-2">
              {links.map((lk, idx) => (
                <a
                  key={idx}
                  href={lk.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full flex items-center justify-between gap-3 px-4 py-4 rounded-xl font-extrabold text-sm sm:text-base transition ${
                    idx === 0
                      ? "bg-[var(--emerald)] hover:bg-[var(--emerald-dark)] text-white hc-invert-btn shadow-sm"
                      : "bg-[var(--surface-muted)] hover:brightness-95 text-[var(--ink)] border border-[var(--border)]"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="truncate">{lk.label}</div>
                    <div className={`text-xs font-medium ${idx === 0 ? "text-white/80" : "text-[var(--ink-muted)]"}`}>
                      Endereço oficial: {lk.officialDomain}
                    </div>
                  </div>
                  <ExternalLink className="w-5 h-5 shrink-0" />
                </a>
              ))}
            </div>
          </div>

          {/* Legal Basis + LAI shortcut */}
          <div className="pt-3 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2 text-xs text-[var(--ink-muted)]">
              <Scale className="w-4 h-4 shrink-0 mt-0.5 text-[var(--emerald)]" />
              <span>
                <strong>Base na lei:</strong> {selectedService.legalBasis}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onGoToLai(selectedService.shortTitle)}
              className="text-xs font-extrabold text-[var(--emerald)] underline shrink-0 cursor-pointer text-left"
            >
              Não conseguiu resolver? Gere um pedido formal (LAI) →
            </button>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <section className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wide text-[var(--emerald)]">
              Município • Estado • Governo Federal
            </span>
            <h2 className="text-xl font-extrabold text-[var(--ink)] mt-0.5">
              Guias simples de serviços e direitos
            </h2>
            <p className="text-xs sm:text-sm text-[var(--ink-muted)] mt-0.5">
              Adaptado para <strong>{location.city} ({stateInfo.uf})</strong>. Sem filas perdidas e sem cair em sites falsos.
            </p>
          </div>
        </div>

        {/* Search + Voice */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ex.: tirar RG, falta remédio, buraco na rua, INSS..."
              aria-label="Pesquisar serviço público ou direito"
              className="w-full pl-11 pr-4 py-3.5 rounded-xl border-2 border-[var(--border)] bg-[var(--bg)] text-base text-[var(--ink)] focus:border-[var(--emerald)]"
            />
          </div>
          <button
            type="button"
            onClick={startVoiceSearch}
            title="Falar o que você procura"
            aria-label="Buscar por voz"
            className={`px-3.5 rounded-xl border-2 font-bold flex items-center justify-center cursor-pointer transition min-w-[50px] ${
              listening
                ? "bg-red-600 text-white border-red-600 animate-pulse"
                : "bg-[var(--bg)] border-[var(--border)] text-[var(--emerald)] hover:border-[var(--emerald)]"
            }`}
          >
            <Mic className="w-5 h-5" />
          </button>
        </div>

        {/* Sphere filter pills */}
        <div className="flex flex-wrap gap-2">
          {(["todos", "municipio", "estado", "federal"] as const).map((sp) => {
            const active = sphereFilter === sp;
            const label =
              sp === "todos"
                ? "Todas as esferas"
                : sp === "municipio"
                ? "Prefeitura"
                : sp === "estado"
                ? "Estado"
                : "Governo Federal";
            return (
              <button
                key={sp}
                type="button"
                onClick={() => setSphereFilter(sp)}
                className={`px-3.5 py-2 rounded-full text-xs font-extrabold border transition cursor-pointer ${
                  active
                    ? "bg-[var(--emerald)] text-white border-[var(--emerald)] hc-invert-btn"
                    : "bg-[var(--surface-muted)] text-[var(--ink)] border-[var(--border)] hover:border-[var(--emerald)]"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Category pills */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setCatFilter("todos")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer border ${
              catFilter === "todos"
                ? "bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]"
                : "bg-[var(--bg)] text-[var(--ink-muted)] border-[var(--border)]"
            }`}
          >
            Todos os temas ({CIVIC_SERVICES.length})
          </button>
          {(Object.keys(CATEGORY_META) as ServiceCategory[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCatFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer border ${
                catFilter === cat
                  ? "bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]"
                  : "bg-[var(--bg)] text-[var(--ink-muted)] border-[var(--border)]"
              }`}
            >
              {CATEGORY_META[cat].label}
            </button>
          ))}
        </div>
      </section>

      {/* Results list */}
      {filtered.length === 0 ? (
        <div className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6 text-center space-y-3">
          <p className="font-bold text-[var(--ink)]">
            Não encontramos um guia pronto para &ldquo;{query}&rdquo;.
          </p>
          <p className="text-sm text-[var(--ink-muted)]">
            Você pode pedir essa informação ou ajuda diretamente ao órgão responsável usando nosso
            gerador de pedido oficial pela Lei de Acesso à Informação.
          </p>
          <button
            type="button"
            onClick={() => onGoToLai(query)}
            className="px-5 py-3 rounded-xl bg-[var(--emerald)] text-white hc-invert-btn font-extrabold text-sm cursor-pointer"
          >
            Criar pedido formal sobre &ldquo;{query}&rdquo; →
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((service) => {
            const sphere = SPHERE_META[service.sphere];
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => {
                  setSelectedService(service);
                  setCheckedDocs({});
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="hc-card w-full text-left rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--emerald)] p-4 sm:p-5 transition cursor-pointer group"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${sphere.badgeBg} ${sphere.badgeText}`}
                      >
                        {sphere.short}
                      </span>
                      <span className="text-[11px] font-bold text-[var(--emerald)]">
                        {service.isFree}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold text-[var(--ink)] group-hover:text-[var(--emerald)] leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--ink-muted)] line-clamp-2 leading-relaxed">
                      {service.plainSummary}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[var(--ink-muted)] group-hover:text-[var(--emerald)] shrink-0 mt-1" />
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
