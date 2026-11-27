"use client";

import React from "react";
import { Volume2, Square } from "lucide-react";
import { useApp } from "./AppProvider";

interface SpeakButtonProps {
  id: string;
  text: string;
  label?: string;
  compact?: boolean;
  className?: string;
}

export function SpeakButton({
  id,
  text,
  label = "Ouvir",
  compact = false,
  className = "",
}: SpeakButtonProps) {
  const { speakingId, speechSupported, speak } = useApp();
  const isSpeaking = speakingId === id;

  if (!speechSupported) return null;

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        speak(id, text);
      }}
      aria-label={isSpeaking ? "Parar leitura em voz alta" : `${label} em voz alta`}
      aria-pressed={isSpeaking}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer ${
        compact ? "px-3 py-1.5 text-xs min-h-[36px]" : "px-4 py-2 text-sm min-h-[44px]"
      } ${
        isSpeaking
          ? "bg-amber-600 text-white shadow-sm hover:bg-amber-700"
          : "bg-[var(--accent-soft)] text-[var(--primary)] border border-[var(--primary-border)] hover:bg-[var(--primary)] hover:text-white"
      } ${className}`}
    >
      {isSpeaking ? (
        <>
          <Square className="w-3.5 h-3.5 fill-current shrink-0" />
          <span>Parar áudio</span>
        </>
      ) : (
        <>
          <Volume2 className="w-4 h-4 shrink-0" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
