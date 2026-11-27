"use client";

import { useState, useEffect } from "react";
import {
  Home,
  Compass,
  Wallet,
  Landmark,
  FileSignature,
  MapPin,
  Contrast,
  Type,
  Info,
  X,
  ShieldCheck,
  Smartphone,
  Scale,
  Download,
} from "lucide-react";
import { getStateByUf } from "@/lib/brazil";
import { ServiceCategory } from "@/lib/services-catalog";
import { stopSpeaking } from "@/lib/speech";
import { LocationModal, SelectedLocation } from "./LocationModal";
import { HomeView, AppTab } from "./HomeView";
import { ServicesGuide } from "./ServicesGuide";
import { BudgetDashboard } from "./BudgetDashboard";
import { CongressDashboard } from "./CongressDashboard";
import { LaiGenerator } from "./LaiGenerator";

const DEFAULT_LOCATION: SelectedLocation = {
  city: "São Paulo",
  uf: "SP",
  cityIbgeId: 3550308,
  stateIbgeId: 35,
  neighborhood: "Vila Olímpia",
};

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function CidadaoClaroApp() {
  const [activeTab, setActiveTab] = useState<AppTab>("inicio");
  const [location, setLocation] = useState<SelectedLocation>(DEFAULT_LOCATION);
  const [locationOpen, setLocationOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  // Accessibility controls
  const [textScale, setTextScale] = useState<"normal" | "large" | "xl">("normal");
  const [highContrast, setHighContrast] = useState(false);

  // Cross-tab state handoff
  const [serviceSearchQuery, setServiceSearchQuery] = useState("");
  const [serviceCategory, setServiceCategory] = useState<ServiceCategory | "todos">("todos");
  const [serviceDirectId, setServiceDirectId] = useState<string | null>(null);
  const [laiPrefillTopic, setLaiPrefillTopic] = useState("");

  // PWA install prompt
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    try {
      const savedLoc = localStorage.getItem("cidadao_claro_loc");
      if (savedLoc) {
        const parsed = JSON.parse(savedLoc) as SelectedLocation;
        if (parsed.city && parsed.uf && parsed.cityIbgeId) {
          setLocation(parsed);
        }
      }
      const savedScale = localStorage.getItem("cidadao_claro_scale");
      if (savedScale === "normal" || savedScale === "large" || savedScale === "xl") {
        setTextScale(savedScale);
      }
      if (localStorage.getItem("cidadao_claro_hc") === "1") {
        setHighContrast(true);
      }
    } catch {
      // ignore storage issues
    }

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    return () => window.removeEventListener("beforeinstallprompt", onBeforeInstall);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.textScale = textScale;
    try {
      localStorage.setItem("cidadao_claro_scale", textScale);
    } catch {}
  }, [textScale]);

  useEffect(() => {
    document.documentElement.dataset.contrast = highContrast ? "high" : "normal";
    try {
      localStorage.setItem("cidadao_claro_hc", highContrast ? "1" : "0");
    } catch {}
  }, [highContrast]);

  const handleSelectLocation = (loc: SelectedLocation) => {
    setLocation(loc);
    try {
      localStorage.setItem("cidadao_claro_loc", JSON.stringify(loc));
    } catch {}
  };

  const navigateTab = (tab: AppTab) => {
    stopSpeaking();
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cycleTextScale = () => {
    setTextScale((prev) => (prev === "normal" ? "large" : prev === "large" ? "xl" : "normal"));
  };

  const handleInstallPwa = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  const stateInfo = getStateByUf(location.uf);

  const navItems: Array<{ id: AppTab; label: string; icon: typeof Home }> = [
    { id: "inicio", label: "Início", icon: Home },
    { id: "servicos", label: "Resolver", icon: Compass },
    { id: "dinheiro", label: "Dinheiro", icon: Wallet },
    { id: "brasilia", label: "Brasília", icon: Landmark },
    { id: "pedir", label: "Pedir (LAI)", icon: FileSignature },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      {/* Top Sticky App Bar */}
      <header className="sticky top-0 z-40 bg-[var(--surface)]/95 backdrop-blur-md border-b border-[var(--border)]">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-2">
          {/* Brand */}
          <button
            type="button"
            onClick={() => navigateTab("inicio")}
            className="flex items-center gap-2.5 text-left cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-[var(--emerald)] text-white hc-invert-btn flex items-center justify-center font-black text-base shadow-xs shrink-0">
              CC
            </div>
            <div className="leading-tight">
              <span className="block font-black text-base sm:text-lg text-[var(--ink)] tracking-tight">
                Cidadão Claro
              </span>
              <span className="block text-[11px] font-semibold text-[var(--ink-muted)] hidden sm:block">
                Transparência e Direitos em Português Simples
              </span>
            </div>
          </button>

          {/* Right Controls: Location + Accessibility */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setLocationOpen(true)}
              aria-label={`Cidade selecionada: ${location.city}, ${stateInfo.uf}. Toque para trocar`}
              className="px-2.5 sm:px-3 py-2 rounded-xl bg-[var(--emerald-soft)] text-[var(--emerald)] text-xs font-extrabold flex items-center gap-1.5 cursor-pointer hover:brightness-95 max-w-[140px] sm:max-w-[200px]"
            >
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                {location.city} ({stateInfo.uf})
              </span>
            </button>

            <button
              type="button"
              onClick={cycleTextScale}
              title="Aumentar tamanho da letra"
              aria-label={`Tamanho da letra: ${textScale}. Toque para alternar`}
              className={`px-2.5 py-2 rounded-xl border text-xs font-black flex items-center gap-1 cursor-pointer transition min-h-[36px] ${
                textScale !== "normal"
                  ? "bg-[var(--emerald)] text-white border-[var(--emerald)] hc-invert-btn"
                  : "bg-[var(--surface-muted)] text-[var(--ink)] border-[var(--border)]"
              }`}
            >
              <Type className="w-3.5 h-3.5" />
              <span>{textScale === "normal" ? "A+" : textScale === "large" ? "A++" : "A"}</span>
            </button>

            <button
              type="button"
              onClick={() => setHighContrast((v) => !v)}
              title="Alto contraste para facilitar leitura"
              aria-label={highContrast ? "Desativar alto contraste" : "Ativar alto contraste"}
              aria-pressed={highContrast}
              className={`p-2 rounded-xl border cursor-pointer transition min-h-[36px] min-w-[36px] flex items-center justify-center ${
                highContrast
                  ? "bg-[#FACC15] text-black border-[#FACC15]"
                  : "bg-[var(--surface-muted)] text-[var(--ink)] border-[var(--border)]"
              }`}
            >
              <Contrast className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setAboutOpen(true)}
              title="Sobre o projeto e Play Store"
              aria-label="Sobre o projeto"
              className="hidden sm:flex p-2 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--ink)] cursor-pointer min-h-[36px] min-w-[36px] items-center justify-center"
            >
              <Info className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Desktop Tab Bar */}
        <nav
          aria-label="Navegação principal"
          className="hidden sm:block border-t border-[var(--border)] bg-[var(--surface)]"
        >
          <div className="max-w-4xl mx-auto px-4 flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTab(item.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-extrabold border-b-2 transition cursor-pointer ${
                    active
                      ? "border-[var(--emerald)] text-[var(--emerald)]"
                      : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 pt-5 pb-28 sm:pb-12">
        {activeTab === "inicio" && (
          <HomeView
            location={location}
            stateInfo={stateInfo}
            onChangeLocation={() => setLocationOpen(true)}
            onSearchService={(q) => {
              setServiceSearchQuery(q);
              setServiceCategory("todos");
              navigateTab("servicos");
            }}
            onOpenServiceById={(id) => {
              setServiceDirectId(id);
              navigateTab("servicos");
            }}
            onOpenCategory={(cat) => {
              setServiceSearchQuery("");
              setServiceCategory(cat);
              navigateTab("servicos");
            }}
            onNavigateTab={navigateTab}
            onOpenAboutModal={() => setAboutOpen(true)}
          />
        )}

        {activeTab === "servicos" && (
          <ServicesGuide
            location={location}
            stateInfo={stateInfo}
            initialQuery={serviceSearchQuery}
            initialCategory={serviceCategory}
            initialServiceId={serviceDirectId}
            onClearInitialService={() => setServiceDirectId(null)}
            onGoToLai={(topic) => {
              setLaiPrefillTopic(topic || "");
              navigateTab("pedir");
            }}
          />
        )}

        {activeTab === "dinheiro" && (
          <BudgetDashboard
            location={location}
            stateInfo={stateInfo}
            onChangeLocation={() => setLocationOpen(true)}
            onGoToLai={(topic) => {
              setLaiPrefillTopic(topic || "");
              navigateTab("pedir");
            }}
          />
        )}

        {activeTab === "brasilia" && (
          <CongressDashboard
            stateInfo={stateInfo}
            onChangeLocation={() => setLocationOpen(true)}
          />
        )}

        {activeTab === "pedir" && (
          <LaiGenerator
            location={location}
            stateInfo={stateInfo}
            prefillTopic={laiPrefillTopic}
          />
        )}

        {/* Subtle Footer */}
        <footer className="mt-10 pt-5 border-t border-[var(--border)] text-xs text-[var(--ink-muted)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p>
            <strong>Cidadão Claro</strong> • Dados públicos em tempo real do Tesouro Nacional (SICONFI),
            IBGE, Câmara dos Deputados e Senado Federal.
          </p>
          <button
            type="button"
            onClick={() => setAboutOpen(true)}
            className="font-bold text-[var(--emerald)] underline text-left sm:text-right cursor-pointer shrink-0"
          >
            Legal Design, Fontes &amp; Play Store
          </button>
        </footer>
      </main>

      {/* Mobile Bottom App Navigation Bar (Play Store / Android native feel) */}
      <nav
        aria-label="Menu inferior do aplicativo"
        className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-[var(--surface)]/95 backdrop-blur-md border-t border-[var(--border)] px-1 py-1.5"
      >
        <div className="grid grid-cols-5 gap-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTab(item.id)}
                className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition cursor-pointer min-h-[54px] ${
                  active
                    ? "bg-[var(--emerald-soft)] text-[var(--emerald)] font-black"
                    : "text-[var(--ink-muted)] font-semibold"
                }`}
              >
                <Icon className={`w-5 h-5 mb-0.5 ${active ? "stroke-[2.5]" : ""}`} />
                <span className="text-[10px] leading-none truncate max-w-full">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Location Picker Modal */}
      <LocationModal
        open={locationOpen}
        current={location}
        onClose={() => setLocationOpen(false)}
        onSelect={handleSelectLocation}
      />

      {/* About / Legal Design / Play Store Modal */}
      {aboutOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="about-modal-title"
        >
          <div className="hc-card w-full sm:max-w-lg max-h-[90vh] bg-[var(--surface)] rounded-t-3xl sm:rounded-3xl border border-[var(--border)] shadow-2xl flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)]">
              <div className="flex items-center gap-2">
                <Scale className="w-5 h-5 text-[var(--emerald)]" />
                <h2 id="about-modal-title" className="text-lg font-extrabold text-[var(--ink)]">
                  Sobre o Cidadão Claro
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setAboutOpen(false)}
                aria-label="Fechar janela"
                className="w-9 h-9 rounded-full bg-[var(--surface-muted)] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 overflow-y-auto text-sm text-[var(--ink)] leading-relaxed">
              <p>
                <strong>O problema:</strong> No Brasil, a transparência existe no papel, mas portais
                governamentais fragmentados entre Municípios, Estados e União criam uma barreira
                invisível — especialmente para cidadãos com baixo letramento digital.
              </p>
              <p>
                <strong>A solução:</strong> O <strong>Cidadão Claro</strong> aplica{" "}
                <strong>Legal Design</strong>, <strong>Linguagem Simples</strong> e{" "}
                <strong>acessibilidade inclusiva</strong> (leitura em voz alta em pt-BR, ajuste de
                fonte e alto contraste) para transformar dados públicos oficiais e serviços do dia a
                dia em um único aplicativo intuitivo.
              </p>

              <div className="hc-surface rounded-xl bg-[var(--emerald-soft)] border border-[var(--border)] p-4 space-y-1.5 text-xs">
                <p className="font-extrabold text-[var(--emerald)] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  Fundamentação Jurídica Brasileira
                </p>
                <ul className="list-disc pl-4 space-y-1">
                  <li>Constituição Federal de 1988 (Arts. 5º, XXXIII e 37, caput — Publicidade)</li>
                  <li>Lei nº 12.527/2011 (Lei de Acesso à Informação — LAI)</li>
                  <li>Lei nº 13.460/2017 (Código de Defesa do Usuário de Serviços Públicos)</li>
                  <li>Lei nº 14.129/2021 (Lei do Governo Digital e Linguagem Simples)</li>
                </ul>
              </div>

              <div className="hc-surface rounded-xl bg-[var(--surface-muted)] border border-[var(--border)] p-4 space-y-2 text-xs">
                <p className="font-extrabold text-[var(--ink)] flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 text-[var(--emerald)]" />
                  Pronto para Celular Android &amp; Google Play Store (PWA + TWA)
                </p>
                <p className="text-[var(--ink-muted)]">
                  Este aplicativo funciona como PWA instalável no Android/iOS e está configurado com{" "}
                  <code>manifest.webmanifest</code>, Service Worker e kit{" "}
                  <strong>Trusted Web Activity (Bubblewrap)</strong> para geração direta do pacote{" "}
                  <code>.aab</code> da Google Play Store.
                </p>
                {installPrompt && (
                  <button
                    type="button"
                    onClick={handleInstallPwa}
                    className="mt-1 px-4 py-2.5 rounded-xl bg-[var(--emerald)] text-white hc-invert-btn font-extrabold text-xs inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    Instalar no meu dispositivo agora
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
