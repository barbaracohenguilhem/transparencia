"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Volume2, Square } from "lucide-react";
import { isSpeechSupported, speakText, stopSpeaking } from "@/lib/speech";

interface SpeakButtonProps {
  text: string;
  label?: string;
  compact?: boolean;
  className?: string;
}

const emptySubscribe = () => () => {};

export function SpeakButton({
  text,
  label = "Ouvir",
  compact = false,
  className = "",
}: SpeakButtonProps) {
  const supported = useSyncExternalStore(emptySubscribe, isSpeechSupported, () => false);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      if (speaking) stopSpeaking();
    };
  }, [speaking]);

  if (!supported) return null;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
    } else {
      const ok = speakText(text, () => setSpeaking(false));
      if (ok) setSpeaking(true);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={speaking}
      aria-label={speaking ? "Parar leitura em voz alta" : `${label} em voz alta`}
      className={`inline-flex items-center justify-center gap-1.5 rounded-full font-extrabold transition cursor-pointer shrink-0 ${
        compact ? "px-3 py-1.5 text-xs min-h-[36px]" : "px-4 py-2 text-xs sm:text-sm min-h-[42px]"
      } ${
        speaking
          ? "bg-[#B54708] text-white shadow-xs"
          : "bg-[var(--emerald-soft)] text-[var(--emerald)] border border-[var(--border)] hover:bg-[var(--emerald)] hover:text-white"
      } ${className}`}
    >
      {speaking ? (
        <>
          <Square className="w-3.5 h-3.5 fill-current shrink-0" />
          <span>Parar</span>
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
