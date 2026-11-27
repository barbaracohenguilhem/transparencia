"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { getStateByUf, StateInfo } from "@/lib/brazil-states";
import { ServiceCategory } from "@/lib/services-catalog";

export type AppTab = "inicio" | "servicos" | "dinheiro" | "brasilia" | "pedir";
export type TextScale = "normal" | "large" | "xl";

export interface UserLocation {
  city: string;
  uf: string;
  cityIbgeId: number;
  stateIbgeId: number;
  neighborhood?: string;
  cep?: string;
}

const DEFAULT_LOCATION: UserLocation = {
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

interface AppContextValue {
  location: UserLocation;
  stateInfo: StateInfo;
  setLocation: (loc: UserLocation) => void;
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  selectedCategory: ServiceCategory | "todos";
  setSelectedCategory: (cat: ServiceCategory | "todos") => void;
  serviceSearch: string;
  setServiceSearch: (q: string) => void;
  openServiceId: string | null;
  setOpenServiceId: (id: string | null) => void;
  locationModalOpen: boolean;
  setLocationModalOpen: (open: boolean) => void;
  aboutModalOpen: boolean;
  setAboutModalOpen: (open: boolean) => void;
  textScale: TextScale;
  cycleTextScale: () => void;
  highContrast: boolean;
  toggleHighContrast: () => void;
  speakingId: string | null;
  speechSupported: boolean;
  speak: (id: string, text: string) => void;
  stopSpeaking: () => void;
  canInstallPwa: boolean;
  triggerInstallPwa: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [location, setLocationState] = useState<UserLocation>(DEFAULT_LOCATION);
  const [activeTab, setActiveTabState] = useState<AppTab>("inicio");
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | "todos">("todos");
  const [serviceSearch, setServiceSearch] = useState("");
  const [openServiceId, setOpenServiceId] = useState<string | null>(null);
  const [locationModalOpen, setLocationModalOpen] = useState(false);
  const [aboutModalOpen, setAboutModalOpen] = useState(false);
  const [textScale, setTextScale] = useState<TextScale>("normal");
  const [highContrast, setHighContrast] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  // Hydrate persisted preferences & register service worker
  useEffect(() => {
    try {
      const savedLoc = localStorage.getItem("cc_location");
      if (savedLoc) {
        const parsed = JSON.parse(savedLoc) as UserLocation;
        if (parsed.city && parsed.uf && parsed.cityIbgeId) {
          setLocationState(parsed);
        }
      }
      const savedScale = localStorage.getItem("cc_text_scale") as TextScale | null;
      if (savedScale === "normal" || savedScale === "large" || savedScale === "xl") {
        setTextScale(savedScale);
      }
      const savedContrast = localStorage.getItem("cc_contrast");
      if (savedContrast === "high") {
        setHighContrast(true);
      }
    } catch {
      // ignore storage errors
    }

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      setSpeechSupported(true);
    }

    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.textScale = textScale;
    try {
      localStorage.setItem("cc_text_scale", textScale);
    } catch {
      // ignore
    }
  }, [textScale]);

  useEffect(() => {
    document.documentElement.dataset.contrast = highContrast ? "high" : "normal";
    try {
      localStorage.setItem("cc_contrast", highContrast ? "high" : "normal");
    } catch {
      // ignore
    }
  }, [highContrast]);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  }, []);

  const speak = useCallback(
    (id: string, text: string) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      if (speakingId === id) {
        window.speechSynthesis.cancel();
        setSpeakingId(null);
        return;
      }

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "pt-BR";
      utterance.rate = 0.96;

      const voices = window.speechSynthesis.getVoices();
      const ptBrVoice =
        voices.find((v) => v.lang.toLowerCase().startsWith("pt-br")) ||
        voices.find((v) => v.lang.toLowerCase().startsWith("pt"));
      if (ptBrVoice) {
        utterance.voice = ptBrVoice;
      }

      utterance.onend = () => setSpeakingId(null);
      utterance.onerror = () => setSpeakingId(null);
      setSpeakingId(id);
      window.speechSynthesis.speak(utterance);
    },
    [speakingId]
  );

  const setLocation = useCallback((loc: UserLocation) => {
    setLocationState(loc);
    try {
      localStorage.setItem("cc_location", JSON.stringify(loc));
    } catch {
      // ignore
    }
  }, []);

  const setActiveTab = useCallback(
    (tab: AppTab) => {
      stopSpeaking();
      setActiveTabState(tab);
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [stopSpeaking]
  );

  const cycleTextScale = useCallback(() => {
    setTextScale((prev) => (prev === "normal" ? "large" : prev === "large" ? "xl" : "normal"));
  }, []);

  const toggleHighContrast = useCallback(() => {
    setHighContrast((prev) => !prev);
  }, []);

  const triggerInstallPwa = useCallback(async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
  }, [deferredPrompt]);

  const stateInfo = getStateByUf(location.uf);

  return (
    <AppContext.Provider
      value={{
        location,
        stateInfo,
        setLocation,
        activeTab,
        setActiveTab,
        selectedCategory,
        setSelectedCategory,
        serviceSearch,
        setServiceSearch,
        openServiceId,
        setOpenServiceId,
        locationModalOpen,
        setLocationModalOpen,
        aboutModalOpen,
        setAboutModalOpen,
        textScale,
        cycleTextScale,
        highContrast,
        toggleHighContrast,
        speakingId,
        speechSupported,
        speak,
        stopSpeaking,
        canInstallPwa: Boolean(deferredPrompt),
        triggerInstallPwa,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
