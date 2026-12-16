import { useState } from 'react';
import { Check, Clock, FileCheck2 } from 'lucide-react';
import { METHODOLOGY_PHASES } from '../data/firmData';

export function MethodologySection() {
  const [selectedStep, setSelectedStep] = useState<string>('02');

  const activePhase =
    METHODOLOGY_PHASES.find((p) => p.step === selectedStep) ??
    METHODOLOGY_PHASES[1];

  return (
    <section
      id="metodologia"
      className="bg-white border-b border-slate-200 py-20 md:py-24"
    >
      <div className="max-w-[1220px] mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0A36F7] mb-3">
            Protocolo
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.2vw,2.75rem)] leading-[1.12] font-semibold text-[#0B1220] mb-4">
            Metodología de Acompañamiento
          </h2>
          <p className="text-base leading-[1.65] text-slate-600">
            Un proceso sistemático, riguroso y transparente desde el primer
            diagnóstico hasta la defensa corporativa continua.
          </p>
        </div>

        {/* 3-Step Horizontal Grid */}
        <div className="relative">
          <div
            className="hidden md:block absolute top-14 left-12 right-12 h-px bg-slate-200"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            {METHODOLOGY_PHASES.map((phase) => {
              const isSelected = phase.step === selectedStep;
              const isCobaltBadge = phase.step === '02';

              return (
                <button
                  key={phase.step}
                  type="button"
                  onClick={() => setSelectedStep(phase.step)}
                  aria-pressed={isSelected}
                  className={`text-left bg-white border p-7 md:p-8 flex flex-col justify-between transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A36F7] ${
                    isSelected
                      ? 'border-[#0A36F7]'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div
                      className={`w-10 h-10 flex items-center justify-center font-mono text-xs font-semibold tabular-nums mb-7 transition-colors ${
                        isCobaltBadge || isSelected
                          ? 'bg-[#0A36F7] text-white'
                          : 'bg-[#0B1220] text-white'
                      }`}
                    >
                      {phase.step}
                    </div>

                    <h3 className="font-serif text-lg font-semibold text-[#0B1220] mb-3">
                      {phase.title}
                    </h3>

                    <p className="text-sm leading-[1.68] text-slate-600 mb-7">
                      {phase.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2 w-full">
                    <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-slate-400">
                      {phase.phaseLabel}
                    </span>
                    <span className="text-[11px] font-semibold text-[#0A36F7] whitespace-nowrap">
                      {isSelected ? 'Detalle activo' : 'Ver alcance'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Phase Deliverable Strip */}
        <div className="mt-8 bg-[#F8FAFC] border border-slate-200 p-6 md:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 lg:border-r lg:border-slate-200 lg:pr-6">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A36F7] mb-2">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Horizonte: {activePhase.duration}</span>
              </div>
              <h4 className="font-serif text-lg font-semibold text-[#0B1220] mb-2">
                Fase {activePhase.step}: {activePhase.title}
              </h4>
              <p className="text-xs leading-[1.65] text-slate-600">
                <strong className="font-semibold text-[#0B1220]">
                  Insumos requeridos:{' '}
                </strong>
                {activePhase.requirements}
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 mb-4">
                <FileCheck2 className="w-3.5 h-3.5 text-[#0A36F7]" aria-hidden="true" />
                <span>Entregables verificables de la fase</span>
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {activePhase.deliverables.map((item) => (
                  <li
                    key={item}
                    className="bg-white border border-slate-200 p-4 flex items-start gap-2.5"
                  >
                    <Check
                      className="w-4 h-4 text-[#0A36F7] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-xs leading-[1.55] text-slate-700">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
