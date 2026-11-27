"use client";

import { useState, useEffect } from "react";
import { X, MapPin, Search, Loader2, Check } from "lucide-react";
import { BRAZIL_STATES, getStateByUf } from "@/lib/brazil";

export interface SelectedLocation {
  city: string;
  uf: string;
  cityIbgeId: number;
  stateIbgeId: number;
  neighborhood?: string;
}

interface LocationModalProps {
  open: boolean;
  current: SelectedLocation;
  onClose: () => void;
  onSelect: (loc: SelectedLocation) => void;
}

const QUICK_CITIES: SelectedLocation[] = [
  { city: "São Paulo", uf: "SP", cityIbgeId: 3550308, stateIbgeId: 35 },
  { city: "Rio de Janeiro", uf: "RJ", cityIbgeId: 3304557, stateIbgeId: 33 },
  { city: "Belo Horizonte", uf: "MG", cityIbgeId: 3106200, stateIbgeId: 31 },
  { city: "Salvador", uf: "BA", cityIbgeId: 2927408, stateIbgeId: 29 },
  { city: "Recife", uf: "PE", cityIbgeId: 2611606, stateIbgeId: 26 },
  { city: "Fortaleza", uf: "CE", cityIbgeId: 2304400, stateIbgeId: 23 },
  { city: "Curitiba", uf: "PR", cityIbgeId: 4106902, stateIbgeId: 41 },
  { city: "Porto Alegre", uf: "RS", cityIbgeId: 4314902, stateIbgeId: 43 },
  { city: "Brasília", uf: "DF", cityIbgeId: 5300108, stateIbgeId: 53 },
];

export function LocationModal({ open, current, onClose, onSelect }: LocationModalProps) {
  const [cep, setCep] = useState("");
  const [cepLoading, setCepLoading] = useState(false);
  const [cepError, setCepError] = useState("");

  const [selectedUf, setSelectedUf] = useState(current.uf);
  const [cities, setCities] = useState<Array<{ id: number; name: string }>>([]);
  const [citiesLoading, setCitiesLoading] = useState(false);
  const [cityFilter, setCityFilter] = useState("");

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setCitiesLoading(true);
    fetch(`/api/municipios?uf=${selectedUf}`)
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled && Array.isArray(data.cities)) {
          setCities(data.cities);
        }
      })
      .catch(() => {
        if (!cancelled) setCities([]);
      })
      .finally(() => {
        if (!cancelled) setCitiesLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open, selectedUf]);

  if (!open) return null;

  const handleCepSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setCepError("");
    const digits = cep.replace(/\D/g, "");
    if (digits.length !== 8) {
      setCepError("Digite os 8 números do CEP (exemplo: 04546-004).");
      return;
    }

    setCepLoading(true);
    try {
      const res = await fetch(`/api/cep?cep=${digits}`);
      const data = await res.json();
      if (!res.ok) {
        setCepError(data.error || "CEP não encontrado.");
      } else {
        onSelect({
          city: data.city,
          uf: data.uf,
          cityIbgeId: data.cityIbgeId,
          stateIbgeId: data.stateIbgeId,
          neighborhood: data.neighborhood || undefined,
        });
        onClose();
      }
    } catch {
      setCepError("Erro ao buscar CEP. Tente escolher sua cidade na lista abaixo.");
    } finally {
      setCepLoading(false);
    }
  };

  const filteredCities = cities.filter((c) =>
    c.name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .includes(
        cityFilter
          .trim()
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
      )
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="location-modal-title"
    >
      <div className="hc-card w-full sm:max-w-lg max-h-[90vh] bg-[var(--surface)] rounded-t-3xl sm:rounded-3xl border border-[var(--border)] shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)]">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[var(--emerald)]" />
            <h2 id="location-modal-title" className="text-lg font-extrabold text-[var(--ink)]">
              Escolher sua cidade
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="w-9 h-9 rounded-full bg-[var(--surface-muted)] flex items-center justify-center text-[var(--ink)] cursor-pointer hover:brightness-95"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-5 overflow-y-auto">
          {/* Option 1: CEP */}
          <form onSubmit={handleCepSearch} className="space-y-2">
            <label htmlFor="cep-input" className="block text-sm font-extrabold text-[var(--ink)]">
              Jeito mais rápido: digite seu CEP
            </label>
            <div className="flex gap-2">
              <input
                id="cep-input"
                type="text"
                inputMode="numeric"
                value={cep}
                onChange={(e) => setCep(e.target.value)}
                placeholder="Ex.: 04546-004"
                maxLength={9}
                className="flex-1 px-4 py-3 rounded-xl border-2 border-[var(--border)] bg-[var(--bg)] text-base font-semibold text-[var(--ink)] focus:border-[var(--emerald)]"
              />
              <button
                type="submit"
                disabled={cepLoading}
                className="px-5 py-3 rounded-xl bg-[var(--emerald)] hover:bg-[var(--emerald-dark)] text-white hc-invert-btn font-extrabold text-sm flex items-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {cepLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                Buscar
              </button>
            </div>
            {cepError && <p className="text-xs font-semibold text-red-700">{cepError}</p>}
          </form>

          {/* Quick Cities */}
          <div className="space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-wide text-[var(--ink-muted)]">
              Atalho rápido (Capitais)
            </p>
            <div className="flex flex-wrap gap-2">
              {QUICK_CITIES.map((qc) => {
                const active = qc.cityIbgeId === current.cityIbgeId;
                return (
                  <button
                    key={qc.cityIbgeId}
                    type="button"
                    onClick={() => {
                      onSelect(qc);
                      onClose();
                    }}
                    className={`px-3 py-2 rounded-full text-xs font-bold border transition cursor-pointer flex items-center gap-1 ${
                      active
                        ? "bg-[var(--emerald)] text-white border-[var(--emerald)] hc-invert-btn"
                        : "bg-[var(--surface-muted)] text-[var(--ink)] border-[var(--border)] hover:border-[var(--emerald)]"
                    }`}
                  >
                    {active && <Check className="w-3.5 h-3.5" />}
                    {qc.city} ({qc.uf})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Option 2: Any of 5,570 IBGE cities */}
          <div className="space-y-2.5 pt-2 border-t border-[var(--border)]">
            <p className="text-sm font-extrabold text-[var(--ink)]">
              Ou escolha entre todos os 5.570 municípios do Brasil:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <select
                value={selectedUf}
                onChange={(e) => {
                  setSelectedUf(e.target.value);
                  setCityFilter("");
                }}
                aria-label="Selecionar Estado"
                className="px-3.5 py-3 rounded-xl border-2 border-[var(--border)] bg-[var(--bg)] text-sm font-bold text-[var(--ink)]"
              >
                {BRAZIL_STATES.map((st) => (
                  <option key={st.uf} value={st.uf}>
                    {st.name} ({st.uf})
                  </option>
                ))}
              </select>
              <input
                type="search"
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                placeholder="Filtrar nome da cidade..."
                aria-label="Filtrar cidade"
                className="px-3.5 py-3 rounded-xl border-2 border-[var(--border)] bg-[var(--bg)] text-sm text-[var(--ink)]"
              />
            </div>

            <div className="max-h-48 overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--bg)] divide-y divide-[var(--border)]">
              {citiesLoading ? (
                <div className="p-4 text-center text-sm text-[var(--ink-muted)] flex items-center justify-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Carregando municípios do IBGE...
                </div>
              ) : filteredCities.length === 0 ? (
                <div className="p-4 text-center text-sm text-[var(--ink-muted)]">
                  Nenhuma cidade encontrada com esse nome.
                </div>
              ) : (
                filteredCities.slice(0, 80).map((c) => {
                  const st = getStateByUf(selectedUf);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        onSelect({
                          city: c.name,
                          uf: st.uf,
                          cityIbgeId: c.id,
                          stateIbgeId: st.ibgeId,
                        });
                        onClose();
                      }}
                      className="w-full text-left px-4 py-3 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--emerald-soft)] flex items-center justify-between cursor-pointer"
                    >
                      <span>{c.name}</span>
                      <span className="text-xs text-[var(--ink-muted)]">{st.uf}</span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
