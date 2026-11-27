"use client";

import { useState, useEffect } from "react";
import {
  Copy,
  Check,
  Download,
  ExternalLink,
  Scale,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Clock,
  Sparkles,
} from "lucide-react";
import { PLAIN_GLOSSARY, StateInfo } from "@/lib/brazil";
import { SelectedLocation } from "./LocationModal";
import { SpeakButton } from "./SpeakButton";

interface LaiTemplate {
  id: string;
  label: string;
  emoji: string;
  defaultSubject: string;
  placeholderLocal: string;
  defaultQuestion: string;
}

const LAI_TEMPLATES: LaiTemplate[] = [
  {
    id: "obra",
    label: "Quanto custou uma obra ou contrato",
    emoji: "🏗️",
    defaultSubject: "Custos, empresa contratada e prazo de obra pública",
    placeholderLocal: "Ex.: Reforma da Escola Municipal ou recapeamento da Av. Principal",
    defaultQuestion:
      "Qual foi o valor total contratado, qual empresa venceu a licitação, quanto já foi pago até hoje e qual a data prevista de conclusão da obra?",
  },
  {
    id: "saude",
    label: "Falta de remédio ou fila no posto de saúde",
    emoji: "🏥",
    defaultSubject: "Estoque de medicamentos e fila de atendimento na rede pública de saúde",
    placeholderLocal: "Ex.: UBS do Bairro Centro / Remédio Losartana ou Insulina",
    defaultQuestion:
      "Qual é o estoque atual do medicamento/exame informado, o motivo da falta ou demora no atendimento e qual a previsão oficial de reposição/normalização?",
  },
  {
    id: "creche",
    label: "Fila de vaga em creche ou escola pública",
    emoji: "🏫",
    defaultSubject: "Lista de espera e critérios de atendimento para vagas em creche/escola",
    placeholderLocal: "Ex.: Creche / CEI do bairro Jardim das Flores",
    defaultQuestion:
      "Quantas crianças estão atualmente na fila de espera por vaga nesta região, qual o critério de prioridade e qual a previsão de ampliação de vagas?",
  },
  {
    id: "gastos",
    label: "Gastos, licitações ou salários de órgão público",
    emoji: "💰",
    defaultSubject: "Detalhamento de contratos, despesas e transparência ativa",
    placeholderLocal: "Ex.: Secretaria de Transporte / Contratos de coleta de lixo",
    defaultQuestion:
      "Solicito cópia ou link público em formato aberto dos contratos vigentes, aditivos e pagamentos efetuados nos últimos 12 meses referentes ao tema acima.",
  },
  {
    id: "rua",
    label: "Iluminação, buraco, lixo ou transporte público",
    emoji: "💡",
    defaultSubject: "Previsão de manutenção e contrato de serviço público essencial",
    placeholderLocal: "Ex.: Rua das Acácias, altura do nº 200 — poste sem luz há 3 semanas",
    defaultQuestion:
      "Qual é o contrato responsável pela manutenção neste local, qual o prazo oficial para atendimento após abertura de protocolo e quando o reparo será realizado?",
  },
];

interface LaiGeneratorProps {
  location: SelectedLocation;
  stateInfo: StateInfo;
  prefillTopic?: string;
}

export function LaiGenerator({ location, stateInfo, prefillTopic = "" }: LaiGeneratorProps) {
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>("obra");
  const [targetSphere, setTargetSphere] = useState<"municipio" | "estado" | "federal">("municipio");
  const [localDetail, setLocalDetail] = useState(prefillTopic);
  const [questionDetail, setQuestionDetail] = useState(LAI_TEMPLATES[0].defaultQuestion);
  const [copied, setCopied] = useState(false);
  const [openGlossaryIdx, setOpenGlossaryIdx] = useState<number | null>(0);

  useEffect(() => {
    if (prefillTopic) {
      setLocalDetail(prefillTopic);
    }
  }, [prefillTopic]);

  const activeTemplate =
    LAI_TEMPLATES.find((t) => t.id === selectedTemplateId) ?? LAI_TEMPLATES[0];

  const handleSelectTemplate = (tpl: LaiTemplate) => {
    setSelectedTemplateId(tpl.id);
    setQuestionDetail(tpl.defaultQuestion);
  };

  const targetAuthority =
    targetSphere === "municipio"
      ? `Prefeitura Municipal de ${location.city} (${stateInfo.uf}) — Serviço de Informação ao Cidadão (e-SIC / Ouvidoria)`
      : targetSphere === "estado"
      ? `Governo do Estado de ${stateInfo.name} (${stateInfo.uf}) — Ouvidoria / e-SIC Estadual`
      : `Órgão competente do Governo Federal — Plataforma Fala.BR (CGU)`;

  const todayFormatted = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date());

  const generatedPetition = `PEDIDO DE ACESSO À INFORMAÇÃO (LEI Nº 12.527/2011)

DESTINATÁRIO: ${targetAuthority}
LOCALIDADE: ${location.city} - ${stateInfo.uf}
DATA: ${todayFormatted}
ASSUNTO: ${activeTemplate.defaultSubject}${localDetail.trim() ? ` — ${localDetail.trim()}` : ""}

Prezado(a) responsável pelo Serviço de Informação ao Cidadão (e-SIC),

Com fundamento no art. 5º, inciso XXXIII, e no art. 37, caput, da Constituição Federal, bem como nos arts. 10, 11 e 12 da Lei nº 12.527/2011 (Lei de Acesso à Informação — LAI) e na Lei nº 14.129/2021 (Lei do Governo Digital e Linguagem Simples), venho solicitar, de forma clara e em formato digital acessível, as seguintes informações públicas:

1. Referência / Local: ${localDetail.trim() || `[Informe aqui o bairro, órgão, escola, posto ou obra em ${location.city}]`}
2. Informação solicitada: ${questionDetail.trim()}

Ressalto que, nos termos do art. 10, § 3º, da Lei nº 12.527/2011, é vedada a exigência de justificativa quanto aos motivos determinantes deste pedido, bem como que a resposta deve ser fornecida preferencialmente de imediato ou no prazo máximo de 20 (vinte) dias, prorrogável por mais 10 (dez) dias mediante justificativa expressa (art. 11, §§ 1º e 2º).

Solicito ainda que, caso o órgão não detenha a informação, o pedido seja encaminhado ao órgão competente ou que seja indicado o caminho exato para obtê-la (art. 11, § 1º, III, da LAI), preferencialmente em linguagem simples e acessível ao cidadão.

Atenciosamente,
Cidadão(ã) requerente — ${location.city}/${stateInfo.uf}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedPetition);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback ignored
    }
  };

  const handleDownload = () => {
    const blob = new Blob([generatedPetition], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pedido-lai-${location.city.toLowerCase().replace(/\s+/g, "-")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      {/* Hero Intro */}
      <section className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[var(--emerald)]">
              <Scale className="w-3.5 h-3.5" />
              Lei nº 12.527/2011 (LAI) • Direito Constitucional
            </span>
            <h2 className="text-xl font-extrabold text-[var(--ink)] mt-0.5">
              Peça qualquer informação pública sem saber juridiquês
            </h2>
          </div>
          <SpeakButton
            compact
            text="Pela Lei de Acesso à Informação, qualquer pessoa pode perguntar a prefeituras, governos estaduais ou ao governo federal onde o dinheiro foi gasto ou cobrar um serviço público. É gratuito, não precisa de advogado e o órgão tem até 20 dias para responder."
          />
        </div>
        <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
          Você escolhe o problema em português comum e o aplicativo escreve o{" "}
          <strong className="text-[var(--ink)]">pedido formal fundamentado na Constituição e na LAI</strong>{" "}
          pronto para colar no Fala.BR ou na Ouvidoria.
        </p>

        {/* Deadlines strip */}
        <div className="grid grid-cols-3 gap-2 pt-1 text-center">
          <div className="hc-surface rounded-xl bg-[var(--emerald-soft)] border border-[var(--border)] p-2.5">
            <p className="text-lg font-black text-[var(--emerald)]">R$ 0</p>
            <p className="text-[11px] font-bold text-[var(--ink)]">100% gratuito</p>
          </div>
          <div className="hc-surface rounded-xl bg-[var(--surface-muted)] border border-[var(--border)] p-2.5">
            <p className="text-lg font-black text-[var(--ink)]">20 dias</p>
            <p className="text-[11px] font-bold text-[var(--ink-muted)]">Prazo por lei</p>
          </div>
          <div className="hc-surface rounded-xl bg-[var(--surface-muted)] border border-[var(--border)] p-2.5">
            <p className="text-lg font-black text-[var(--ink)]">Sem motivo</p>
            <p className="text-[11px] font-bold text-[var(--ink-muted)]">Não precisa justificar</p>
          </div>
        </div>
      </section>

      {/* Step 1: Choose topic */}
      <section className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5 space-y-4">
        <div className="space-y-2">
          <h3 className="text-sm sm:text-base font-extrabold text-[var(--ink)]">
            1. Sobre o que você quer perguntar ou cobrar?
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {LAI_TEMPLATES.map((tpl) => {
              const active = tpl.id === selectedTemplateId;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => handleSelectTemplate(tpl)}
                  className={`text-left p-3.5 rounded-xl border-2 transition cursor-pointer flex items-center gap-2.5 ${
                    active
                      ? "bg-[var(--emerald-soft)] border-[var(--emerald)] font-extrabold text-[var(--ink)]"
                      : "bg-[var(--bg)] border-[var(--border)] font-semibold text-[var(--ink)] hover:border-[var(--emerald)]"
                  }`}
                >
                  <span className="text-lg shrink-0" aria-hidden="true">
                    {tpl.emoji}
                  </span>
                  <span className="text-xs sm:text-sm leading-snug">{tpl.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Sphere */}
        <div className="space-y-2">
          <h3 className="text-sm sm:text-base font-extrabold text-[var(--ink)]">
            2. Para qual governo vai o pedido?
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: "municipio", label: `Prefeitura (${location.city})` },
                { id: "estado", label: `Estado (${stateInfo.uf})` },
                { id: "federal", label: "Governo Federal" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTargetSphere(opt.id)}
                className={`py-2.5 px-2 rounded-xl text-xs font-extrabold border-2 transition cursor-pointer truncate ${
                  targetSphere === opt.id
                    ? "bg-[var(--emerald)] text-white border-[var(--emerald)] hc-invert-btn"
                    : "bg-[var(--bg)] text-[var(--ink)] border-[var(--border)]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Step 3: Plain inputs */}
        <div className="space-y-3">
          <div>
            <label htmlFor="lai-local" className="block text-sm font-extrabold text-[var(--ink)] mb-1">
              3. Qual local, bairro, posto, escola ou órgão?
            </label>
            <input
              id="lai-local"
              type="text"
              value={localDetail}
              onChange={(e) => setLocalDetail(e.target.value)}
              placeholder={activeTemplate.placeholderLocal}
              className="w-full px-4 py-3 rounded-xl border-2 border-[var(--border)] bg-[var(--bg)] text-sm sm:text-base text-[var(--ink)] focus:border-[var(--emerald)]"
            />
          </div>

          <div>
            <label htmlFor="lai-question" className="block text-sm font-extrabold text-[var(--ink)] mb-1">
              4. Escreva com suas palavras o que quer saber (já deixamos um modelo pronto!):
            </label>
            <textarea
              id="lai-question"
              rows={3}
              value={questionDetail}
              onChange={(e) => setQuestionDetail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-[var(--border)] bg-[var(--bg)] text-sm sm:text-base text-[var(--ink)] focus:border-[var(--emerald)] leading-relaxed"
            />
          </div>
        </div>
      </section>

      {/* Generated Legal Document */}
      <section className="hc-card rounded-2xl bg-[var(--surface)] border-2 border-[var(--emerald)] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[var(--emerald)]" />
            <h3 className="text-base sm:text-lg font-extrabold text-[var(--ink)]">
              Seu pedido jurídico pronto para enviar
            </h3>
          </div>
          <SpeakButton compact text={generatedPetition} label="Ouvir texto" />
        </div>

        <pre className="hc-surface whitespace-pre-wrap font-sans text-xs sm:text-sm leading-relaxed text-[var(--ink)] bg-[var(--bg)] border border-[var(--border)] rounded-xl p-4 max-h-80 overflow-y-auto">
          {generatedPetition}
        </pre>

        {/* Action buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="w-full py-3.5 px-4 rounded-xl bg-[var(--emerald)] hover:bg-[var(--emerald-dark)] text-white hc-invert-btn font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? "Texto copiado! Agora cole no portal" : "1. Copiar texto pronto"}
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="w-full py-3.5 px-4 rounded-xl bg-[var(--surface-muted)] border border-[var(--border)] hover:border-[var(--emerald)] text-[var(--ink)] font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Baixar arquivo (.txt)
          </button>
        </div>

        <div className="space-y-2 pt-1">
          <p className="text-xs font-extrabold uppercase tracking-wide text-[var(--ink-muted)]">
            2. Agora protocolo grátis no canal oficial:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <a
              href="https://falabr.cgu.gov.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl border-2 border-[var(--emerald)] text-[var(--emerald)] font-extrabold text-xs sm:text-sm hover:bg-[var(--emerald-soft)]"
            >
              <span>Abrir Fala.BR Oficial (União e Municípios)</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>
            <a
              href={stateInfo.ouvidoriaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl border border-[var(--border)] text-[var(--ink)] font-bold text-xs sm:text-sm hover:border-[var(--emerald)]"
            >
              <span>Ouvidoria / e-SIC de {stateInfo.name}</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>
          </div>
          <p className="text-xs text-[var(--ink-muted)] flex items-center gap-1.5 pt-1">
            <Clock className="w-3.5 h-3.5 shrink-0" />
            Se o órgão negar ou não responder em 20 dias, você tem 10 dias para recorrer no mesmo
            sistema, sem advogado.
          </p>
        </div>
      </section>

      {/* Glossário sem Juridiquês */}
      <section className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5 space-y-3">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[var(--emerald)]" />
          <div>
            <h3 className="text-lg font-extrabold text-[var(--ink)]">
              Dicionário sem Juridiquês
            </h3>
            <p className="text-xs text-[var(--ink-muted)]">
              Tradução simples das palavras difíceis dos sites de transparência.
            </p>
          </div>
        </div>

        <div className="space-y-2">
          {PLAIN_GLOSSARY.map((item, idx) => {
            const isOpen = openGlossaryIdx === idx;
            return (
              <div
                key={idx}
                className="hc-surface rounded-xl border border-[var(--border)] bg-[var(--bg)] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenGlossaryIdx(isOpen ? null : idx)}
                  className="w-full text-left px-4 py-3.5 flex items-center justify-between gap-2 font-extrabold text-sm text-[var(--ink)] cursor-pointer"
                >
                  <span>{item.term}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 shrink-0 text-[var(--emerald)]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 shrink-0 text-[var(--ink-muted)]" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 space-y-2 border-t border-[var(--border)] pt-3 bg-[var(--surface)]">
                    <p className="text-sm text-[var(--ink)] leading-relaxed">{item.simple}</p>
                    <p className="text-xs text-[var(--ink-muted)] bg-[var(--surface-muted)] rounded-lg p-2.5">
                      <strong>Na prática:</strong> {item.example}
                    </p>
                    <SpeakButton compact text={`${item.term}. ${item.simple} Exemplo na prática: ${item.example}`} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
