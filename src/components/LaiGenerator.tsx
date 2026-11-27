"use client";

import { useState, useMemo } from "react";
import {
  Copy,
  Check,
  Download,
  ExternalLink,
  Scale,
  BookOpen,
  ChevronDown,
  ChevronUp,
  FileText,
  Info,
} from "lucide-react";
import { StateInfo, PLAIN_GLOSSARY } from "@/lib/brazil";
import { SpeakButton } from "./SpeakButton";

interface LaiGeneratorProps {
  stateInfo: StateInfo;
  cityName: string;
  initialTopic?: string;
}

type LaiSphere = "municipio" | "estado" | "federal";

interface LaiTemplate {
  id: string;
  title: string;
  defaultSphere: LaiSphere;
  placeLabel: string;
  placePlaceholder: string;
  detailLabel: string;
  detailPlaceholder: string;
  buildBody: (place: string, detail: string, targetOrg: string) => string;
}

const LAI_TEMPLATES: LaiTemplate[] = [
  {
    id: "obra",
    title: "Quanto custou uma obra ou compra pública?",
    defaultSphere: "municipio",
    placeLabel: "Qual obra, rua, escola ou contrato?",
    placePlaceholder: "Ex.: Reforma do Posto de Saúde da Vila Mariana",
    detailLabel: "O que você quer saber?",
    detailPlaceholder: "Ex.: Valor total contratado, empresa responsável e prazo para terminar",
    buildBody: (place, detail, targetOrg) =>
      `Solicito à ${targetOrg}, em formato aberto e de fácil leitura, informações detalhadas sobre ${place || "[informar a obra ou contrato]"}, especificamente: ${detail || "valor total contratado e já pago, nome e CNPJ da empresa contratada, número do contrato/licitação, cronograma previsto e situação atual da execução"}.`,
  },
  {
    id: "saude",
    title: "Falta de remédio, médico ou exame no SUS",
    defaultSphere: "municipio",
    placeLabel: "Qual posto de saúde (UBS), UPA ou hospital?",
    placePlaceholder: "Ex.: UBS Jardim das Flores",
    detailLabel: "Qual remédio, exame ou especialidade está faltando?",
    detailPlaceholder: "Ex.: Insulina / consulta com cardiologista — fila e previsão de normalização",
    buildBody: (place, detail, targetOrg) =>
      `Solicito à ${targetOrg} esclarecimentos oficiais sobre o atendimento na unidade ${place || "[informar nome da unidade de saúde]"}, especificamente quanto a: ${detail || "estoque atual e previsão de reposição de medicamentos essenciais, número de pessoas aguardando atendimento na fila e prazo médio de espera"}.`,
  },
  {
    id: "creche",
    title: "Fila de creche ou vaga em escola pública",
    defaultSphere: "municipio",
    placeLabel: "Qual bairro ou região?",
    placePlaceholder: "Ex.: Bairro Campo Limpo",
    detailLabel: "O que você deseja saber?",
    detailPlaceholder: "Ex.: Quantas crianças estão na fila de creche e previsão de abertura de novas vagas",
    buildBody: (place, detail, targetOrg) =>
      `Solicito à ${targetOrg} dados atualizados sobre a oferta de vagas na rede pública de ensino na região de ${place || "[informar bairro ou escola]"}, em especial: ${detail || "quantidade atual de crianças em lista de espera, critérios públicos de prioridade e previsão de atendimento ou abertura de novas vagas"}.`,
  },
  {
    id: "gastos",
    title: "Relatório de gastos, contratos ou salários de um órgão",
    defaultSphere: "estado",
    placeLabel: "Qual secretaria, empresa pública ou órgão?",
    placePlaceholder: "Ex.: Secretaria de Transportes / Secretaria de Educação",
    detailLabel: "Quais dados você quer consultar?",
    detailPlaceholder: "Ex.: Lista de contratos sem licitação firmados nos últimos 12 meses",
    buildBody: (place, detail, targetOrg) =>
      `Solicito à ${targetOrg} acesso aos registros públicos referentes ao órgão ${place || "[informar secretaria ou órgão]"}, contendo: ${detail || "relação de despesas, contratos vigentes, justificativas legais e valores efetivamente pagos no período mais recente"}.`,
  },
  {
    id: "livre",
    title: "Outro pedido com as minhas palavras",
    defaultSphere: "municipio",
    placeLabel: "Assunto ou local",
    placePlaceholder: "Ex.: Iluminação pública da Rua das Palmeiras",
    detailLabel: "Explique de forma simples o que você quer saber",
    detailPlaceholder: "Ex.: Qual o prazo para troca dos postes apagados e qual empresa é responsável?",
    buildBody: (place, detail, targetOrg) =>
      `Solicito à ${targetOrg} informações claras e objetivas sobre: ${place || "[assunto]"}. Detalhamento do pedido: ${detail || "[descrever a informação solicitada]"}.`,
  },
];

export function LaiGenerator({ stateInfo, cityName, initialTopic = "" }: LaiGeneratorProps) {
  const [templateId, setTemplateId] = useState<string>(initialTopic ? "livre" : "obra");
  const [sphere, setSphere] = useState<LaiSphere>("municipio");
  const [place, setPlace] = useState<string>(initialTopic);
  const [detail, setDetail] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [showGlossary, setShowGlossary] = useState(false);

  const template = useMemo(
    () => LAI_TEMPLATES.find((t) => t.id === templateId) ?? LAI_TEMPLATES[0],
    [templateId]
  );

  const targetOrg =
    sphere === "municipio"
      ? `Prefeitura Municipal de ${cityName} (${stateInfo.uf})`
      : sphere === "estado"
      ? `Governo do Estado de ${stateInfo.name} (${stateInfo.uf})`
      : "Administração Pública Federal (União)";

  const todayFormatted = new Date().toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const generatedLetter = useMemo(() => {
    const body = template.buildBody(place.trim(), detail.trim(), targetOrg);
    return `PEDIDO DE ACESSO À INFORMAÇÃO (LEI Nº 12.527/2011 — LAI)

Ao Serviço de Informação ao Cidadão (e-SIC / Ouvidoria)
Órgão destinatário: ${targetOrg}
Data: ${todayFormatted}

Prezados(as),

Com fundamento no art. 5º, inciso XXXIII, da Constituição Federal, nos arts. 10 e 11 da Lei nº 12.527/2011 (Lei de Acesso à Informação) e no dever de linguagem simples previsto na Lei nº 14.129/2021 (Lei do Governo Digital), apresento o seguinte pedido de informação pública:

${body}

Solicito que a resposta seja encaminhada preferencialmente em meio digital e em linguagem clara e acessível. Registro que, conforme o art. 10, § 3º, da Lei nº 12.527/2011, não é exigida justificativa sobre os motivos do pedido, e que o prazo legal para resposta é de até 20 (vinte) dias, prorrogáveis por mais 10 (dez) mediante justificativa expressa (art. 11, §§ 1º e 2º).

Atenciosamente,
Cidadão(ã) — ${cityName}/${stateInfo.uf}`;
  }, [template, place, detail, targetOrg, todayFormatted, cityName, stateInfo.uf]);

  const handleSelectTemplate = (t: LaiTemplate) => {
    setTemplateId(t.id);
    setSphere(t.defaultSphere);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedLetter);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback ignored
    }
  };

  const handleDownload = () => {
    const blob = new Blob([generatedLetter], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pedido-lai-${cityName.toLowerCase().replace(/\s+/g, "-")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const sendChannelUrl =
    sphere === "estado"
      ? stateInfo.ouvidoriaUrl
      : "https://falabr.cgu.gov.br/";

  const sendChannelLabel =
    sphere === "estado"
      ? `Abrir Ouvidoria / e-SIC de ${stateInfo.name}`
      : sphere === "municipio"
      ? `Protocolar no Fala.BR (aceita Prefeituras e União)`
      : "Protocolar no Fala.BR (Governo Federal)";

  return (
    <div className="space-y-4">
      {/* Intro Banner */}
      <section className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[var(--emerald)]">
              <Scale className="w-4 h-4" />
              Direito Garantido na Lei (LAI — Lei 12.527/2011)
            </span>
            <h2 className="text-xl font-extrabold text-[var(--ink)]">
              Montar Pedido Oficial de Informação
            </h2>
          </div>
          <SpeakButton
            compact
            text="Pela Lei de Acesso à Informação, qualquer pessoa pode perguntar para a Prefeitura, para o Estado ou para o Governo Federal quanto custou uma obra, por que falta remédio ou ver contratos públicos. É de graça, você não precisa explicar o motivo, e o governo tem até 20 dias para responder. Escolha o tema abaixo que eu monto o texto oficial pronto para você."
          />
        </div>
        <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
          Qualquer cidadão pode cobrar informações públicas <strong>de graça</strong> e{" "}
          <strong>sem precisar dizer o motivo</strong>. Escolha abaixo o que você quer saber e
          geramos o pedido formal com a base na lei pronto para enviar.
        </p>
        <div className="rounded-xl bg-[var(--emerald-soft)] border border-[var(--border)] p-3 flex items-start gap-2.5 text-xs sm:text-sm text-[var(--ink)]">
          <Info className="w-4 h-4 text-[var(--emerald)] shrink-0 mt-0.5" />
          <span>
            <strong>Prazo na lei:</strong> o órgão público tem até <strong>20 dias</strong> para
            responder (ou 30 com justificativa). Se recusar sem motivo, você pode recorrer.
          </span>
        </div>
      </section>

      {/* Wizard */}
      <section className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5 space-y-5">
        {/* Step 1 */}
        <div className="space-y-2.5">
          <p className="text-sm font-extrabold text-[var(--ink)]">
            1. Sobre o que você quer perguntar ou cobrar?
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {LAI_TEMPLATES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => handleSelectTemplate(t)}
                className={`text-left p-3.5 rounded-xl border-2 text-sm font-bold transition cursor-pointer ${
                  templateId === t.id
                    ? "bg-[var(--emerald-soft)] border-[var(--emerald)] text-[var(--ink)]"
                    : "bg-[var(--bg)] border-[var(--border)] text-[var(--ink-muted)] hover:border-[var(--emerald)]"
                }`}
              >
                {t.title}
              </button>
            ))}
          </div>
        </div>

        {/* Step 2 */}
        <div className="space-y-2.5">
          <p className="text-sm font-extrabold text-[var(--ink)]">
            2. Para qual governo vai o pedido?
          </p>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: "municipio", label: `Prefeitura`, sub: cityName },
                { id: "estado", label: `Estado`, sub: stateInfo.uf },
                { id: "federal", label: `Governo Federal`, sub: "Brasília" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSphere(opt.id)}
                className={`p-3 rounded-xl border-2 text-center transition cursor-pointer ${
                  sphere === opt.id
                    ? "bg-[var(--emerald)] text-white border-[var(--emerald)] hc-invert-btn"
                    : "bg-[var(--bg)] text-[var(--ink)] border-[var(--border)] hover:border-[var(--emerald)]"
                }`}
              >
                <div className="text-xs sm:text-sm font-extrabold">{opt.label}</div>
                <div
                  className={`text-[11px] truncate ${
                    sphere === opt.id ? "opacity-90" : "text-[var(--ink-muted)]"
                  }`}
                >
                  {opt.sub}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Step 3 */}
        <div className="space-y-3">
          <p className="text-sm font-extrabold text-[var(--ink)]">
            3. Complete com poucas palavras (opcional):
          </p>
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-[var(--ink-muted)] mb-1">
                {template.placeLabel}
              </label>
              <input
                type="text"
                value={place}
                onChange={(e) => setPlace(e.target.value)}
                placeholder={template.placePlaceholder}
                className="w-full px-3.5 py-3 rounded-xl border-2 border-[var(--border)] bg-[var(--bg)] text-sm text-[var(--ink)] focus:border-[var(--emerald)] focus:bg-[var(--surface)]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[var(--ink-muted)] mb-1">
                {template.detailLabel}
              </label>
              <textarea
                rows={2}
                value={detail}
                onChange={(e) => setDetail(e.target.value)}
                placeholder={template.detailPlaceholder}
                className="w-full px-3.5 py-3 rounded-xl border-2 border-[var(--border)] bg-[var(--bg)] text-sm text-[var(--ink)] focus:border-[var(--emerald)] focus:bg-[var(--surface)]"
              />
            </div>
          </div>
        </div>

        {/* Generated preview */}
        <div className="space-y-3 pt-2 border-t border-[var(--border)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-extrabold text-[var(--ink)] flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-[var(--emerald)]" />
              Seu pedido pronto (com base legal):
            </h3>
            <SpeakButton text={generatedLetter} label="Ouvir pedido" compact />
          </div>

          <pre className="hc-surface whitespace-pre-wrap font-sans text-xs sm:text-sm leading-relaxed p-4 rounded-xl bg-[var(--surface-muted)] border border-[var(--border)] text-[var(--ink)]">
            {generatedLetter}
          </pre>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[var(--emerald)] hover:bg-[var(--emerald-dark)] text-white hc-invert-btn font-extrabold text-sm transition cursor-pointer shadow-xs"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? "Texto copiado!" : "Copiar texto do pedido"}
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[var(--surface)] border-2 border-[var(--border)] hover:border-[var(--emerald)] text-[var(--ink)] font-bold text-sm transition cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Baixar arquivo (.txt)
            </button>
          </div>

          <a
            href={sendChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 p-4 rounded-xl bg-[#155EEF] text-white font-bold hover:brightness-95 transition"
          >
            <div>
              <div className="text-sm sm:text-base">{sendChannelLabel}</div>
              <div className="text-xs text-blue-100 mt-0.5">
                Cole o texto copiado acima para receber seu número de protocolo oficial
              </div>
            </div>
            <ExternalLink className="w-5 h-5 shrink-0" />
          </a>
        </div>
      </section>

      {/* Plain-language Glossary */}
      <section className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] overflow-hidden">
        <button
          type="button"
          onClick={() => setShowGlossary((v) => !v)}
          className="w-full p-5 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[var(--surface-muted)] transition"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[var(--gold-soft)] text-[#92400E] flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-[var(--ink)]">
                Dicionário sem Juridiquês
              </h3>
              <p className="text-xs sm:text-sm text-[var(--ink-muted)]">
                O que significam palavras difíceis dos sites do governo (Empenhado, LAI, Licitação...)
              </p>
            </div>
          </div>
          {showGlossary ? (
            <ChevronUp className="w-5 h-5 text-[var(--ink-muted)] shrink-0" />
          ) : (
            <ChevronDown className="w-5 h-5 text-[var(--ink-muted)] shrink-0" />
          )}
        </button>

        {showGlossary && (
          <div className="px-5 pb-5 space-y-3 border-t border-[var(--border)] pt-4">
            {PLAIN_GLOSSARY.map((item, idx) => (
              <div
                key={idx}
                className="hc-surface p-4 rounded-xl bg-[var(--surface-muted)] border border-[var(--border)] space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-extrabold text-sm sm:text-base text-[var(--ink)]">
                    {item.term}
                  </h4>
                  <SpeakButton compact text={`${item.term}. ${item.simple} Exemplo: ${item.example}`} />
                </div>
                <p className="text-sm text-[var(--ink)] leading-relaxed">{item.simple}</p>
                <p className="text-xs text-[var(--ink-muted)]">
                  <strong>Na prática:</strong> {item.example}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Legal Foundation Card (great for Insper Law professors!) */}
      <section className="hc-card rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5 space-y-2.5">
        <h3 className="text-sm font-extrabold uppercase tracking-wide text-[var(--emerald)]">
          Fundamentação Jurídica do Projeto
        </h3>
        <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
          O <strong>Cidadão Claro</strong> aplica princípios de <strong>Legal Design</strong> e{" "}
          <strong>Linguagem Simples</strong> para transformar deveres legais de transparência ativa e
          governo digital em acesso real para qualquer brasileiro:
        </p>
        <ul className="text-xs sm:text-sm text-[var(--ink)] space-y-1.5 list-disc pl-5">
          <li>
            <strong>CF/88, Art. 5º, XXXIII e Art. 37:</strong> direito fundamental de receber
            informações dos órgãos públicos e princípio da publicidade.
          </li>
          <li>
            <strong>Lei nº 12.527/2011 (LAI):</strong> transparência ativa em formato acessível e
            direito de pedido gratuito sem necessidade de justificativa.
          </li>
          <li>
            <strong>Lei nº 14.129/2021 (Governo Digital, Art. 3º, VI):</strong> dever expresso do
            Estado de usar <em>linguagem clara e compreensível a qualquer cidadão</em>.
          </li>
          <li>
            <strong>Lei nº 13.460/2017:</strong> Código de Defesa do Usuário de Serviços Públicos.
          </li>
        </ul>
      </section>
    </div>
  );
}
