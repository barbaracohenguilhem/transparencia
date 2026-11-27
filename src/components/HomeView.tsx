"use client";

import { useState, useEffect } from "react";
import {
  Search,
  Mic,
  IdCard,
  HeartPulse,
  Wallet,
  Construction,
  Scale,
  BarChart3,
  ArrowRight,
  MapPin,
  Smartphone,
  ShieldCheck,
  Landmark,
} from "lucide-react";
import { StateInfo } from "@/lib/brazil";
import { ServiceCategory } from "@/lib/services-catalog";
import { formatBRLCompact } from "@/lib/format";
import { SelectedLocation } from "./LocationModal";
import { SpeakButton } from "./SpeakButton";

export type AppTab = "inicio" | "servicos" | "dinheiro" | "brasilia" | "pedir";

interface HomeViewProps {
  location: SelectedLocation;
  stateInfo: StateInfo;
  onChangeLocation: () => void;
  onSearchService: (query: string) => void;
  onOpenServiceById: (id: string) => void;
  onOpenCategory: (cat: ServiceCategory) => void;
  onNavigateTab: (tab: AppTab) => void;
  onOpenAboutModal: () => void;
}

export function HomeView({
  location,
  stateInfo,
  onChangeLocation,
  onSearchService,
  onOpenServiceById,
  onOpenCategory,
  onNavigateTab,
  onOpenAboutModal,
}: HomeViewProps) {
  const [searchInput, setSearchInput] = useState("");
  const [listening, setListening] = useState(false);
  const [cityHighlight, setCityHighlight] = useState<{
    year: number;
    totalPaid: number;
    perCapitaTotal: number;
    institution: string;
  } | null>(null);

  useEffect(() => {
    let active = true;
    fetch(`/api/orcamento?enteId=${location.cityIbgeId}&scope=city`)
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (active && json && json.totalPaid) {
          setCityHighlight({
            year: json.year,
            totalPaid: json.totalPaid,
            perCapitaTotal: json.perCapitaTotal,
            institution: json.institution,
          });
        } else if (active) {
          setCityHighlight(null);
        }
      })
      .catch(() => {
        if (active) setCityHighlight(null);
      });
    return () => {
      active = false;
    };
  }, [location.cityIbgeId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchService(searchInput.trim());
  };

  const startVoice = () => {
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
        const t = e?.results?.[0]?.[0]?.transcript || "";
        setListening(false);
        if (t) {
          setSearchInput(t);
          onSearchService(t);
        }
      };
      rec.onerror = () => setListening(false);
      rec.onend = () => setListening(false);
      rec.start();
    } catch {
      setListening(false);
    }
  };

  const shortcuts = [
    {
      title: "Documentos",
      subtitle: "RG novo, CPF, Título, CNH",
      icon: IdCard,
      accent: "bg-[#E9F0FF] text-[#1D4ED8]",
      action: () => onOpenCategory("documentos"),
    },
    {
      title: "Saúde (SUS)",
      subtitle: "Remédios grátis e consultas",
      icon: HeartPulse,
      accent: "bg-[#E7F4EE] text-[#0F5132]",
      action: () => onOpenCategory("saude"),
    },
    {
      title: "Benefícios e INSS",
      subtitle: "Bolsa Família, CadÚnico, BPC",
      icon: Wallet,
      accent: "bg-[#FEF6DC] text-[#92400E]",
      action: () => onOpenCategory("beneficios"),
    },
    {
      title: "Sua Rua e Cidade",
      subtitle: "Buraco, luz, lixo, prefeitura",
      icon: Construction,
      accent: "bg-[#FEF0E6] text-[#9A3412]",
      action: () => onOpenCategory("cidade"),
    },
    {
      title: "Seus Direitos",
      subtitle: "Defensoria grátis e Procon",
      icon: Scale,
      accent: "bg-[#F3E8FF] text-[#6B21A8]",
      action: () => onOpenCategory("justica"),
    },
    {
      title: "Ver Dinheiro Público",
      subtitle: `Contas de ${location.city} e ${stateInfo.uf}`,
      icon: BarChart3,
      accent: "bg-[#E7F4EE] text-[#0F5132]",
      action: () => onNavigateTab("dinheiro"),
    },
  ];

  return (
    <div className="space-y-5">
      {/* Main Hero Card */}
      <section className="hc-card rounded-3xl bg-[var(--surface)] border border-[var(--border)] p-5 sm:p-7 space-y-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onChangeLocation}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--emerald-soft)] text-[var(--emerald)] text-xs font-extrabold cursor-pointer hover:brightness-95"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>
              {location.city} ({stateInfo.uf})
            </span>
            <span className="underline ml-1">Trocar</span>
          </button>

          <SpeakButton
            compact
            label="Ouvir boas-vindas"
            text={`Bem-vindo ao Cidadão Claro. Aqui você resolve serviços públicos, entende para onde vai o dinheiro da Prefeitura de ${location.city} e do Estado de ${stateInfo.name}, acompanha seus deputados em Brasília e cria pedidos pela Lei de Acesso à Informação, tudo em português simples.`}
          />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-black text-[var(--ink)] tracking-tight leading-tight">
            O que você precisa resolver ou descobrir hoje?
          </h1>
          <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
            Todos os canais de <strong>Município, Estado e Governo Federal</strong> reunidos em
            português simples — sem burocracia e sem juridiquês.
          </p>
        </div>

        {/* Friendly Search Form */}
        <form onSubmit={handleSubmit} className="space-y-2.5">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-[var(--ink-muted)] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Digite ou fale: tirar RG, remédio, buraco, INSS..."
                aria-label="O que você precisa resolver hoje?"
                className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-[var(--border)] bg-[var(--bg)] text-base font-medium text-[var(--ink)] focus:border-[var(--emerald)]"
              />
            </div>
            <button
              type="button"
              onClick={startVoice}
              title="Falar no microfone"
              aria-label="Pesquisar falando no microfone"
              className={`px-4 rounded-2xl border-2 flex items-center justify-center cursor-pointer transition min-w-[54px] ${
                listening
                  ? "bg-red-600 text-white border-red-600 animate-pulse"
                  : "bg-[var(--bg)] border-[var(--border)] text-[var(--emerald)] hover:border-[var(--emerald)]"
              }`}
            >
              <Mic className="w-5 h-5" />
            </button>
          </div>

          {/* Quick tap examples */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-[var(--ink-muted)] font-semibold mr-1">Mais pedidos:</span>
            {[
              { label: "Tirar RG novo", id: "rg-cin" },
              { label: "Remédio no SUS", id: "sus-remedios" },
              { label: "Buraco ou poste", id: "prefeitura-rua" },
              { label: "Advogado grátis", id: "defensoria-advogado" },
            ].map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => onOpenServiceById(chip.id)}
                className="px-3 py-1.5 rounded-full bg-[var(--surface-muted)] hover:bg-[var(--emerald-soft)] hover:text-[var(--emerald)] text-[var(--ink)] font-bold border border-[var(--border)] cursor-pointer transition"
              >
                {chip.label}
              </button>
            ))}
          </div>
        </form>
      </section>

      {/* 6 Big Visual Shortcuts */}
      <section className="space-y-3">
        <h2 className="text-base sm:text-lg font-extrabold text-[var(--ink)] px-1">
          Escolha o que você precisa:
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {shortcuts.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                type="button"
                onClick={item.action}
                className="hc-card text-left rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--emerald)] p-4 space-y-3 transition cursor-pointer group flex flex-col justify-between min-h-[132px]"
              >
                <div
                  className={`w-11 h-11 rounded-xl ${item.accent} flex items-center justify-center`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-extrabold text-sm sm:text-base text-[var(--ink)] group-hover:text-[var(--emerald)] leading-snug">
                    {item.title}
                  </p>
                  <p className="text-xs text-[var(--ink-muted)] mt-0.5 leading-snug">
                    {item.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Live Municipal Transparency Teaser */}
      <section className="hc-card rounded-2xl bg-[var(--emerald)] text-white p-5 sm:p-6 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-white/80">
              <Landmark className="w-3.5 h-3.5" />
              Transparência ao vivo • {location.city} ({stateInfo.uf})
            </span>
            <h2 className="text-lg sm:text-xl font-black leading-snug">
              {cityHighlight
                ? `Em ${cityHighlight.year}, sua cidade gastou ${formatBRLCompact(
                    cityHighlight.totalPaid
                  )} do dinheiro público`
                : `Veja para onde vai o dinheiro de ${location.city}`}
            </h2>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
              {cityHighlight && cityHighlight.perCapitaTotal > 0
                ? `Isso dá cerca de ${formatBRLCompact(
                    cityHighlight.perCapitaTotal
                  )} por morador no ano. Veja em barras simples quanto foi para Saúde, Educação e Segurança.`
                : "Traduzimos os números do Tesouro Nacional e do Congresso para qualquer pessoa entender."}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onNavigateTab("dinheiro")}
            className="px-4 py-3 rounded-xl bg-white text-[#0F5132] font-extrabold text-sm inline-flex items-center gap-2 cursor-pointer hover:bg-white/90"
          >
            Ver gastos da minha cidade
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab("brasilia")}
            className="px-4 py-3 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
          >
            Fiscalizar deputados de {stateInfo.uf}
          </button>
        </div>
      </section>

      {/* 3 Spheres Visual Explainer + LAI CTA */}
      <section className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5 space-y-4">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-[var(--ink)]">
            Não sabe qual governo procurar? É fácil:
          </h2>
          <p className="text-xs sm:text-sm text-[var(--ink-muted)]">
            A Constituição divide o Brasil em 3 níveis. Cada um resolve uma parte da sua vida:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div className="hc-surface rounded-xl bg-[#FEF0E6]/70 border border-[var(--border)] p-3.5 space-y-1">
            <span className="text-xs font-black uppercase text-[#9A3412]">1. Prefeitura (Município)</span>
            <p className="text-xs text-[var(--ink)] leading-relaxed">
              Postos de saúde (UBS), creches, lixo, iluminação pública, asfalto e ônibus municipais.
            </p>
          </div>
          <div className="hc-surface rounded-xl bg-[#FEF6DC]/70 border border-[var(--border)] p-3.5 space-y-1">
            <span className="text-xs font-black uppercase text-[#92400E]">2. Estado ({stateInfo.uf})</span>
            <p className="text-xs text-[var(--ink)] leading-relaxed">
              RG (CIN), Polícia Militar/Civil, Detran (CNH), ensino médio, Defensoria e hospitais estaduais.
            </p>
          </div>
          <div className="hc-surface rounded-xl bg-[#E9F0FF]/70 border border-[var(--border)] p-3.5 space-y-1">
            <span className="text-xs font-black uppercase text-[#1D4ED8]">3. Governo Federal</span>
            <p className="text-xs text-[var(--ink)] leading-relaxed">
              INSS, CPF, Bolsa Família, Farmácia Popular, Título de Eleitor, SUS nacional e leis federais.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--border)]">
          <div className="flex items-center gap-2 text-xs text-[var(--ink-muted)]">
            <ShieldCheck className="w-4 h-4 text-[var(--emerald)] shrink-0" />
            <span>Não achou o que queria no portal oficial? Você pode exigir por lei.</span>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab("pedir")}
            className="text-xs sm:text-sm font-extrabold text-[var(--emerald)] underline cursor-pointer"
          >
            Gerar Pedido pela LAI →
          </button>
        </div>
      </section>

      {/* Play Store / Install App Banner */}
      <section className="hc-card rounded-2xl bg-[var(--surface-muted)] border border-[var(--border)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[var(--emerald-soft)] text-[var(--emerald)] flex items-center justify-center shrink-0">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-extrabold text-[var(--ink)]">
              Use como aplicativo no celular (Android / Play Store TWA)
            </p>
            <p className="text-xs text-[var(--ink-muted)]">
              Projeto de Legal Design, Linguagem Simples e Transparência Pública com dados oficiais em tempo real.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenAboutModal}
          className="px-4 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--emerald)] text-xs font-extrabold text-[var(--ink)] shrink-0 cursor-pointer"
        >
          Sobre o projeto e Play Store
        </button>
      </section>
    </div>
  );
}
