"use client";

import { useState, useEffect, useMemo } from "react";
import {
  Search,
  Loader2,
  ExternalLink,
  Mail,
  Receipt,
  ArrowLeft,
  Users,
  FileText,
  Landmark,
  AlertCircle,
} from "lucide-react";
import { StateInfo } from "@/lib/brazil";
import { formatBRL, formatDateBR } from "@/lib/format";
import { SpeakButton } from "./SpeakButton";

interface Deputy {
  id: number;
  name: string;
  party: string;
  uf: string;
  photo: string;
  email: string;
  profileUrl: string;
}

interface Senator {
  id: string;
  name: string;
  fullName: string;
  party: string;
  uf: string;
  photo: string;
  email: string;
  profileUrl: string;
}

interface DeputyExpensesResponse {
  deputyId: number;
  totalRecent: number;
  receiptCount: number;
  categories: Array<{ name: string; amount: number; sharePercent: number }>;
  items: Array<{
    date: string | null;
    category: string;
    supplier: string;
    amount: number;
    receiptUrl: string | null;
  }>;
  source: string;
  officialPortalUrl: string;
}

interface Bill {
  id: number;
  code: string;
  summary: string;
  presentedAt: string | null;
  officialUrl: string;
  pollUrl: string;
}

interface CongressDashboardProps {
  stateInfo: StateInfo;
  onChangeLocation: () => void;
}

export function CongressDashboard({ stateInfo, onChangeLocation }: CongressDashboardProps) {
  const [subTab, setSubTab] = useState<"deputados" | "senadores" | "leis">("deputados");
  const [deputies, setDeputies] = useState<Deputy[]>([]);
  const [senators, setSenators] = useState<Senator[]>([]);
  const [loadingReps, setLoadingReps] = useState(true);
  const [repsError, setRepsError] = useState("");
  const [search, setSearch] = useState("");

  // Selected deputy expenses
  const [selectedDeputy, setSelectedDeputy] = useState<Deputy | null>(null);
  const [expenses, setExpenses] = useState<DeputyExpensesResponse | null>(null);
  const [loadingExpenses, setLoadingExpenses] = useState(false);
  const [expensesError, setExpensesError] = useState("");

  // Bills
  const [bills, setBills] = useState<Bill[]>([]);
  const [loadingBills, setLoadingBills] = useState(false);
  const [billsLoaded, setBillsLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    setLoadingReps(true);
    setRepsError("");
    setSelectedDeputy(null);

    fetch(`/api/deputados?uf=${stateInfo.uf}`)
      .then(async (r) => {
        const json = await r.json();
        if (!r.ok) throw new Error(json.error || "Erro ao carregar parlamentares.");
        if (active) {
          setDeputies(json.deputies ?? []);
          setSenators(json.senators ?? []);
        }
      })
      .catch((err: Error) => {
        if (active) setRepsError(err.message);
      })
      .finally(() => {
        if (active) setLoadingReps(false);
      });

    return () => {
      active = false;
    };
  }, [stateInfo.uf]);

  useEffect(() => {
    if (subTab !== "leis" || billsLoaded) return;
    let active = true;
    setLoadingBills(true);
    fetch("/api/proposicoes")
      .then((r) => r.json())
      .then((json) => {
        if (active && Array.isArray(json.bills)) {
          setBills(json.bills);
          setBillsLoaded(true);
        }
      })
      .finally(() => {
        if (active) setLoadingBills(false);
      });
    return () => {
      active = false;
    };
  }, [subTab, billsLoaded]);

  const openDeputyExpenses = (dep: Deputy) => {
    setSelectedDeputy(dep);
    setExpenses(null);
    setExpensesError("");
    setLoadingExpenses(true);

    fetch(`/api/deputados/${dep.id}/despesas`)
      .then(async (r) => {
        const json = await r.json();
        if (!r.ok) throw new Error(json.error || "Não foi possível carregar as notas fiscais.");
        setExpenses(json);
      })
      .catch((err: Error) => setExpensesError(err.message))
      .finally(() => setLoadingExpenses(false));
  };

  const filteredDeputies = useMemo(() => {
    const q = search
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
    if (!q) return deputies;
    return deputies.filter((d) =>
      `${d.name} ${d.party}`
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .includes(q)
    );
  }, [deputies, search]);

  // Deputy expense detail view
  if (selectedDeputy) {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setSelectedDeputy(null)}
          className="inline-flex items-center gap-2 text-sm font-bold text-[var(--emerald)] hover:underline cursor-pointer py-1"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar para Deputados de {stateInfo.name}
        </button>

        <article className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5 space-y-5">
          <div className="flex items-center gap-4">
            {selectedDeputy.photo ? (
              <img
                src={selectedDeputy.photo}
                alt={`Foto oficial de ${selectedDeputy.name}`}
                className="w-16 h-16 rounded-2xl object-cover border border-[var(--border)] bg-[var(--surface-muted)] shrink-0"
              />
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-[var(--emerald-soft)] flex items-center justify-center font-black text-xl text-[var(--emerald)]">
                {selectedDeputy.name.charAt(0)}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-[#E9F0FF] text-[#1D4ED8]">
                {selectedDeputy.party} • {selectedDeputy.uf}
              </span>
              <h2 className="text-xl font-extrabold text-[var(--ink)] truncate mt-1">
                {selectedDeputy.name}
              </h2>
              <div className="flex flex-wrap gap-3 mt-1.5">
                {selectedDeputy.email && (
                  <a
                    href={`mailto:${selectedDeputy.email}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[var(--emerald)] hover:underline"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Enviar e-mail ao gabinete
                  </a>
                )}
                <a
                  href={selectedDeputy.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[var(--ink-muted)] hover:underline"
                >
                  Página na Câmara <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="hc-surface rounded-xl bg-[var(--emerald-soft)] border border-[var(--border)] p-3.5 text-xs sm:text-sm text-[var(--ink)]">
            <strong>O que é a Cota Parlamentar?</strong> Além do salário, deputados recebem verba
            pública para pagar passagens, gasolina, escritório e divulgação do mandato. Abaixo estão
            as <strong>notas fiscais reais</strong> publicadas na Câmara dos Deputados.
          </div>

          {loadingExpenses && (
            <div className="py-8 text-center space-y-2">
              <Loader2 className="w-7 h-7 animate-spin text-[var(--emerald)] mx-auto" />
              <p className="text-sm font-bold text-[var(--ink-muted)]">
                Buscando notas fiscais oficiais na Câmara...
              </p>
            </div>
          )}

          {!loadingExpenses && expensesError && (
            <div className="p-4 rounded-xl bg-red-50 text-red-800 text-sm font-semibold">
              {expensesError}
            </div>
          )}

          {!loadingExpenses && expenses && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-[var(--ink-muted)]">
                    Soma das últimas {expenses.receiptCount} notas fiscais
                  </p>
                  <p className="text-3xl font-black text-[var(--emerald)]">
                    {formatBRL(expenses.totalRecent)}
                  </p>
                </div>
                <SpeakButton
                  compact
                  text={`Deputado federal ${selectedDeputy.name}, do partido ${selectedDeputy.party} de ${selectedDeputy.uf}. Nas últimas ${expenses.receiptCount} notas fiscais registradas na Câmara dos Deputados, o total gasto na cota parlamentar foi de ${formatBRL(expenses.totalRecent)}.`}
                />
              </div>

              {/* Categories */}
              {expenses.categories.length > 0 && (
                <div className="space-y-2.5">
                  <h3 className="text-sm font-extrabold text-[var(--ink)]">
                    Onde esse dinheiro foi gasto:
                  </h3>
                  {expenses.categories.map((cat, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="font-bold text-[var(--ink)]">{cat.name}</span>
                        <span className="font-extrabold text-[var(--ink)]">
                          {formatBRL(cat.amount)}
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-[var(--border)] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[var(--emerald)]"
                          style={{ width: `${Math.max(4, cat.sharePercent)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Individual receipts */}
              <div className="space-y-2.5">
                <h3 className="text-sm font-extrabold text-[var(--ink)]">
                  Últimas notas fiscais oficiais:
                </h3>
                {expenses.items.length === 0 ? (
                  <p className="text-sm text-[var(--ink-muted)]">
                    Nenhuma despesa recente registrada na Cota Parlamentar para este mandato.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {expenses.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="hc-surface p-3.5 rounded-xl bg-[var(--bg)] border border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      >
                        <div className="space-y-0.5 min-w-0">
                          <p className="text-xs font-extrabold text-[var(--emerald)]">
                            {item.category} • {formatDateBR(item.date)}
                          </p>
                          <p className="text-sm font-bold text-[var(--ink)] truncate">
                            {item.supplier}
                          </p>
                        </div>
                        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                          <span className="text-base font-black text-[var(--ink)]">
                            {formatBRL(item.amount)}
                          </span>
                          {item.receiptUrl && (
                            <a
                              href={item.receiptUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[var(--emerald-soft)] text-[var(--emerald)] text-xs font-bold hover:brightness-95"
                            >
                              <Receipt className="w-3.5 h-3.5" />
                              Ver nota
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </article>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <section className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#1D4ED8]">
              Dados ao Vivo • Câmara dos Deputados e Senado Federal
            </span>
            <h2 className="text-xl font-extrabold text-[var(--ink)] mt-0.5">
              Quem representa {stateInfo.name} ({stateInfo.uf}) em Brasília
            </h2>
          </div>
          <button
            type="button"
            onClick={onChangeLocation}
            className="text-xs font-bold text-[var(--emerald)] underline cursor-pointer"
          >
            Trocar Estado
          </button>
        </div>

        {/* Subtabs */}
        <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[var(--surface-muted)] border border-[var(--border)]">
          <button
            type="button"
            onClick={() => setSubTab("deputados")}
            className={`py-2.5 px-2 rounded-lg text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 transition cursor-pointer ${
              subTab === "deputados"
                ? "bg-[var(--emerald)] text-white hc-invert-btn"
                : "text-[var(--ink-muted)]"
            }`}
          >
            <Users className="w-4 h-4 shrink-0" />
            <span>Deputados ({deputies.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab("senadores")}
            className={`py-2.5 px-2 rounded-lg text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 transition cursor-pointer ${
              subTab === "senadores"
                ? "bg-[var(--emerald)] text-white hc-invert-btn"
                : "text-[var(--ink-muted)]"
            }`}
          >
            <Landmark className="w-4 h-4 shrink-0" />
            <span>Senadores ({senators.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab("leis")}
            className={`py-2.5 px-2 rounded-lg text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 transition cursor-pointer ${
              subTab === "leis"
                ? "bg-[var(--emerald)] text-white hc-invert-btn"
                : "text-[var(--ink-muted)]"
            }`}
          >
            <FileText className="w-4 h-4 shrink-0" />
            <span>Leis Hoje</span>
          </button>
        </div>
      </section>

      {/* DEPUTADOS */}
      {subTab === "deputados" && (
        <div className="space-y-3">
          <div className="relative">
            <Search className="w-5 h-5 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Buscar deputado ou partido de ${stateInfo.uf}...`}
              aria-label="Buscar deputado federal"
              className="w-full pl-11 pr-4 py-3.5 rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] text-base text-[var(--ink)] focus:border-[var(--emerald)]"
            />
          </div>

          {loadingReps ? (
            <div className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-8 text-center space-y-2">
              <Loader2 className="w-7 h-7 animate-spin text-[var(--emerald)] mx-auto" />
              <p className="text-sm font-bold text-[var(--ink-muted)]">
                Carregando deputados oficiais da Câmara...
              </p>
            </div>
          ) : repsError ? (
            <div className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5 flex items-center gap-2 text-sm text-red-700">
              <AlertCircle className="w-5 h-5 shrink-0" />
              {repsError}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredDeputies.slice(0, 40).map((dep) => (
                <button
                  key={dep.id}
                  type="button"
                  onClick={() => openDeputyExpenses(dep)}
                  className="hc-card text-left rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--emerald)] p-4 flex items-center gap-3.5 transition cursor-pointer group"
                >
                  {dep.photo ? (
                    <img
                      src={dep.photo}
                      alt={dep.name}
                      loading="lazy"
                      className="w-14 h-14 rounded-xl object-cover bg-[var(--surface-muted)] border border-[var(--border)] shrink-0"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-xl bg-[var(--emerald-soft)] flex items-center justify-center font-black text-[var(--emerald)] shrink-0">
                      {dep.name.charAt(0)}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="font-extrabold text-sm sm:text-base text-[var(--ink)] truncate group-hover:text-[var(--emerald)]">
                      {dep.name}
                    </p>
                    <p className="text-xs font-bold text-[var(--ink-muted)]">
                      {dep.party} • {dep.uf}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--emerald)] mt-1">
                      <Receipt className="w-3.5 h-3.5" />
                      Ver notas fiscais e gastos →
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SENADORES */}
      {subTab === "senadores" && (
        <div className="space-y-3">
          {loadingReps ? (
            <div className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-8 text-center">
              <Loader2 className="w-7 h-7 animate-spin text-[var(--emerald)] mx-auto" />
            </div>
          ) : (
            senators.map((sen) => (
              <div
                key={sen.id}
                className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-4 sm:p-5 flex items-center gap-4"
              >
                {sen.photo ? (
                  <img
                    src={sen.photo}
                    alt={sen.name}
                    className="w-16 h-16 rounded-2xl object-cover bg-[var(--surface-muted)] border border-[var(--border)] shrink-0"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-2xl bg-[var(--emerald-soft)] flex items-center justify-center font-black text-xl text-[var(--emerald)]">
                    {sen.name.charAt(0)}
                  </div>
                )}
                <div className="min-w-0 flex-1 space-y-1">
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-[#E9F0FF] text-[#1D4ED8]">
                    Senador(a) • {sen.party} / {sen.uf}
                  </span>
                  <h3 className="font-extrabold text-base sm:text-lg text-[var(--ink)]">
                    {sen.name}
                  </h3>
                  <div className="flex flex-wrap gap-3 pt-1">
                    {sen.email && (
                      <a
                        href={`mailto:${sen.email}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[var(--emerald)] hover:underline"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        Enviar e-mail
                      </a>
                    )}
                    <a
                      href={sen.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[var(--ink-muted)] hover:underline"
                    >
                      Ver atuação no Senado <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* PROJETOS DE LEI */}
      {subTab === "leis" && (
        <div className="space-y-3">
          <div className="hc-card rounded-2xl bg-[var(--emerald-soft)] border border-[var(--border)] p-4 text-xs sm:text-sm text-[var(--ink)]">
            <strong>Você sabia?</strong> Qualquer brasileiro pode entrar na página oficial da Câmara
            e votar <strong>&ldquo;Concordo&rdquo;</strong> ou <strong>&ldquo;Discordo&rdquo;</strong>{" "}
            nos projetos de lei em discussão agora.
          </div>

          {loadingBills ? (
            <div className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-8 text-center space-y-2">
              <Loader2 className="w-7 h-7 animate-spin text-[var(--emerald)] mx-auto" />
              <p className="text-sm font-bold text-[var(--ink-muted)]">
                Buscando projetos de lei apresentados recentemente...
              </p>
            </div>
          ) : (
            bills.map((bill) => (
              <article
                key={bill.id}
                className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-[#E9F0FF] text-[#1D4ED8]">
                    {bill.code}
                  </span>
                  {bill.presentedAt && (
                    <span className="text-xs text-[var(--ink-muted)]">
                      Apresentado em {formatDateBR(bill.presentedAt)}
                    </span>
                  )}
                </div>
                <p className="text-sm sm:text-base font-medium text-[var(--ink)] leading-relaxed">
                  {bill.summary}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <SpeakButton compact text={`Projeto de Lei ${bill.code}. ${bill.summary}`} />
                  <a
                    href={bill.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--emerald)] text-white hc-invert-btn text-xs font-extrabold hover:brightness-95"
                  >
                    Ler e opinar na Câmara
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))
          )}
        </div>
      )}
    </div>
  );
}
