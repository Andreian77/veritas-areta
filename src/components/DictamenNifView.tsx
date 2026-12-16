import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileSpreadsheet,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { DIAGNOSTIC_QUESTIONS } from '../data/firmData';

interface DictamenNifViewProps {
  onBackHome: () => void;
  onSendToContact: (area: string, summary: string) => void;
}

const ENTITY_TYPES = [
  'S.A. de C.V.',
  'S.A.P.I. de C.V.',
  'S. de R.L. de C.V.',
  'Grupo / Controladora',
];

export function DictamenNifView({
  onBackHome,
  onSendToContact,
}: DictamenNifViewProps) {
  const [entityType, setEntityType] = useState<string>(ENTITY_TYPES[0]);
  const [answers, setAnswers] = useState<Record<string, number>>({
    'q-dictamen': 0,
    'q-nif': 1,
    'q-materialidad': 1,
    'q-corporativo': 0,
  });

  const evaluation = useMemo(() => {
    let totalScore = 0;
    const findings: {
      categoryLabel: string;
      legalBasis: string;
      selectedLabel: string;
      note: string;
      score: number;
      maxScore: number;
    }[] = [];

    for (const q of DIAGNOSTIC_QUESTIONS) {
      const optIdx = answers[q.id] ?? 0;
      const selected = q.options[optIdx] ?? q.options[0];
      totalScore += selected.score;
      findings.push({
        categoryLabel: q.categoryLabel,
        legalBasis: q.legalBasis,
        selectedLabel: selected.label,
        note: selected.note,
        score: selected.score,
        maxScore: q.riskWeight,
      });
    }

    let statusLabel = 'Blindaje Sólido';
    let statusDetail =
      'Su estructura presenta un nivel alto de alineación con normativa NIF y criterios fiscales del SAT. Se recomienda mantenimiento preventivo anual.';
    let priorityArea = 'Auditoría y Dictámenes';

    if (totalScore < 55) {
      statusLabel = 'Exposición Crítica';
      statusDetail =
        'Existen brechas relevantes de materialidad, conciliación contable o gobierno societario susceptibles de observación en facultades de comprobación.';
      priorityArea = 'Cumplimiento y Diagnóstico Fiscal';
    } else if (totalScore < 85) {
      statusLabel = 'Blindaje Parcial';
      statusDetail =
        'Cumplimiento operativo vigente, con áreas de oportunidad técnica en expedientes de materialidad, notas NIF o actualización societaria.';
      priorityArea = 'Consultoría Fiscal Avanzada y Estrategia Internacional';
    }

    return {
      totalScore,
      statusLabel,
      statusDetail,
      priorityArea,
      findings,
    };
  }, [answers]);

  const handleReset = () => {
    setEntityType(ENTITY_TYPES[0]);
    setAnswers({
      'q-dictamen': 0,
      'q-nif': 0,
      'q-materialidad': 0,
      'q-corporativo': 0,
    });
  };

  const handleCanalizar = () => {
    const summaryLines = [
      `Pre-Diagnóstico Técnico NIF & Fiscal (${entityType}) — Índice estimado: ${evaluation.totalScore}/100 (${evaluation.statusLabel}).`,
      ...evaluation.findings.map(
        (f) => `- ${f.categoryLabel}: ${f.selectedLabel} (${f.score}/${f.maxScore} pts)`
      ),
    ];
    onSendToContact(evaluation.priorityArea, summaryLines.join('\n'));
  };

  return (
    <main className="bg-[#F8FAFC] min-h-[calc(100vh-72px)] py-12 md:py-16 border-b border-slate-200">
      <div className="max-w-[1220px] mx-auto px-6">
        {/* Back Breadcrumb & Screen Header */}
        <div className="mb-10">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] uppercase text-slate-600 hover:text-[#0A36F7] transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Volver a Vista General de la Firma</span>
          </button>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0A36F7] mb-3">
                Dictamen &amp; Normativa NIF · Evaluador Técnico
              </p>
              <h1 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.1] font-semibold text-[#0B1220] mb-3">
                Evaluación de Cumplimiento{' '}
                <span className="italic text-[#0A36F7] font-medium">
                  Fiscal &amp; Financiero
                </span>
              </h1>
              <p className="text-sm md:text-base leading-[1.65] text-slate-600">
                Herramienta preliminar para directores financieros y comités de
                auditoría. Configure el perfil societario para obtener un mapa de
                riesgos bajo Código Fiscal de la Federación y normas CINIF 2026.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-300 hover:border-slate-400 text-xs font-semibold uppercase tracking-[0.08em] text-[#0B1220] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Restablecer</span>
              </button>
            </div>
          </div>
        </div>

        {/* Entity Selector */}
        <div className="bg-white border border-slate-200 p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-slate-400 mb-1">
                Régimen Societario
              </p>
              <p className="text-sm font-semibold text-[#0B1220]">
                Seleccione la figura jurídica principal de la entidad evaluada
              </p>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="radiogroup"
              aria-label="Régimen societario"
            >
              {ENTITY_TYPES.map((type) => {
                const active = entityType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setEntityType(type)}
                    className={`px-4 py-2 text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#0A36F7] border-[#0A36F7] text-white font-semibold'
                        : 'bg-[#F8FAFC] border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main 2-Column Assessment Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 4 Compliance Criteria */}
          <div className="lg:col-span-7 space-y-5">
            {DIAGNOSTIC_QUESTIONS.map((q, index) => {
              const selectedIdx = answers[q.id] ?? 0;
              return (
                <section
                  key={q.id}
                  className="bg-white border border-slate-200 p-6 md:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#0A36F7]">
                      0{index + 1}. {q.categoryLabel}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {q.legalBasis}
                    </span>
                  </div>

                  <h2 className="font-serif text-lg font-semibold text-[#0B1220] mb-5">
                    {q.title}
                  </h2>

                  <div className="space-y-2.5">
                    {q.options.map((option, optIdx) => {
                      const isChecked = selectedIdx === optIdx;
                      return (
                        <button
                          key={option.label}
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              [q.id]: optIdx,
                            }))
                          }
                          aria-pressed={isChecked}
                          className={`w-full text-left p-4 border transition-colors cursor-pointer ${
                            isChecked
                              ? 'border-[#0A36F7] bg-[#0A36F7]/[0.03]'
                              : 'border-slate-200 hover:border-slate-300 bg-white'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <p className="text-sm font-semibold text-[#0B1220] mb-1">
                                {option.label}
                              </p>
                              <p className="text-xs text-slate-500">
                                {option.note}
                              </p>
                            </div>
                            <span
                              className={`font-mono text-xs font-semibold tabular-nums shrink-0 ${
                                isChecked ? 'text-[#0A36F7]' : 'text-slate-400'
                              }`}
                            >
                              {option.score}/{q.riskWeight}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>

          {/* Right: Live Technical Readiness Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-white border border-slate-200 p-7">
              <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-200">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-slate-400 mb-1">
                    Resultado Técnico Preliminar
                  </p>
                  <p className="text-sm font-semibold text-[#0B1220]">
                    {entityType}
                  </p>
                </div>
                <FileSpreadsheet
                  className="w-5 h-5 text-[#0A36F7]"
                  aria-hidden="true"
                />
              </div>

              <div className="flex items-baseline justify-between gap-4 mb-3">
                <p className="font-sans text-4xl font-bold text-[#0B1220] tabular-nums">
                  {evaluation.totalScore}
                  <span className="text-lg font-medium text-slate-400">
                    /100
                  </span>
                </p>

                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] ${
                    evaluation.totalScore >= 85
                      ? 'text-emerald-700'
                      : evaluation.totalScore >= 55
                      ? 'text-[#0A36F7]'
                      : 'text-amber-700'
                  }`}
                >
                  {evaluation.totalScore >= 85 ? (
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{evaluation.statusLabel}</span>
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2 bg-slate-100 mb-5 overflow-hidden">
                <div
                  className="h-full bg-[#0A36F7] transition-all duration-200"
                  style={{ width: `${evaluation.totalScore}%` }}
                />
              </div>

              <p className="text-xs leading-[1.65] text-slate-600 mb-6">
                {evaluation.statusDetail}
              </p>

              {/* Breakdown List */}
              <div className="border-t border-slate-200 pt-5 mb-6 space-y-3">
                <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-slate-400">
                  Desglose por Criterio
                </p>
                {evaluation.findings.map((finding) => (
                  <div
                    key={finding.categoryLabel}
                    className="flex items-center justify-between gap-3 text-xs py-1.5 border-b border-slate-100 last:border-b-0"
                  >
                    <span className="text-slate-700 truncate">
                      {finding.categoryLabel}
                    </span>
                    <span className="font-mono font-semibold text-[#0B1220] tabular-nums shrink-0">
                      {finding.score}/{finding.maxScore}
                    </span>
                  </div>
                ))}
              </div>

              <div className="bg-[#F8FAFC] border border-slate-200 p-4 mb-6">
                <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-slate-400 mb-1">
                  Práctica Recomendada
                </p>
                <p className="text-xs font-semibold text-[#0B1220]">
                  {evaluation.priorityArea}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCanalizar}
                className="w-full py-3.5 px-5 bg-[#0A36F7] hover:bg-[#0028D6] text-white text-xs font-semibold tracking-[0.1em] uppercase inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Canalizar Diagnóstico al Socio</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
