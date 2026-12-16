import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HERO_TECHNICAL_MODULES } from '../data/firmData';
import { BrandMark } from './BrandMark';

interface HeroSectionProps {
  onRequestDiagnostic: () => void;
  onExploreServices: () => void;
  onOpenDictamenScreen: () => void;
}

export function HeroSection({
  onRequestDiagnostic,
  onExploreServices,
  onOpenDictamenScreen,
}: HeroSectionProps) {
  const [selectedModuleId, setSelectedModuleId] = useState<string>(
    HERO_TECHNICAL_MODULES[0].id
  );

  const activeModule =
    HERO_TECHNICAL_MODULES.find((m) => m.id === selectedModuleId) ??
    HERO_TECHNICAL_MODULES[0];

  return (
    <section
      aria-label="Enfoque técnico e institucional"
      className="bg-white border-b border-slate-200 py-16 md:py-20"
    >
      <div className="max-w-[1220px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Editorial Value Proposition */}
          <div className="lg:col-span-7 flex flex-col">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-slate-500 mb-5">
              Arquitectura Corporativa · Veritas y Areté
            </p>

            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.08] tracking-[-0.02em] font-semibold text-[#0B1220] mb-6 max-w-2xl">
              Excelencia jurídica y{' '}
              <span className="italic text-[#0A36F7] font-medium">
                precisión financiera
              </span>{' '}
              bajo un mismo criterio técnico.
            </h2>

            <p className="text-base md:text-[17px] leading-[1.68] text-slate-600 max-w-xl mb-8">
              Estrategia integral en derecho corporativo, planeación tributaria y
              dictámenes contables para empresas líderes en México. Asesoramiento
              blindado con rigor técnico y confidencialidad absoluta.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-12">
              <button
                type="button"
                onClick={onRequestDiagnostic}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#0A36F7] hover:bg-[#0028D6] text-white text-xs font-semibold tracking-[0.1em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A36F7]"
              >
                <span>Solicitar Diagnóstico</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center justify-center px-6 py-3.5 bg-white hover:bg-slate-50 text-[#0B1220] border border-slate-300 hover:border-slate-400 text-xs font-semibold tracking-[0.1em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A36F7]"
              >
                Conocer Servicios
              </button>
            </div>

            {/* Bottom 3-Column Trust Metadata Strip */}
            <div className="pt-7 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-slate-400 mb-1">
                  Protocolo
                </p>
                <p className="text-sm font-medium text-[#0B1220]">
                  Confidencialidad NDA
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-slate-400 mb-1">
                  Acreditación
                </p>
                <p className="text-sm font-medium text-[#0B1220]">
                  Normativa NIF &amp; SAT
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-slate-400 mb-1">
                  Sede Corporativa
                </p>
                <p className="text-sm font-medium text-[#0B1220]">
                  Col. Florida, Álvaro Obregón
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Architectural Technical Inspection Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#F8FAFC] border border-slate-200 p-6 md:p-7">
              {/* Top Module Header */}
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-slate-400 mb-1">
                    Módulo Técnico Operativo
                  </p>
                  <h3 className="font-sans text-xs font-semibold tracking-[0.06em] uppercase text-[#0B1220]">
                    Gobierno Corporativo &amp; Auditoría
                  </h3>
                </div>
                <span className="font-mono text-[11px] font-medium text-[#0A36F7] tracking-[0.08em] uppercase whitespace-nowrap shrink-0">
                  CDMX · MEX
                </span>
              </div>

              {/* Interactive Module Segmented Switcher */}
              <div
                className="grid grid-cols-3 gap-1 bg-slate-200/70 p-1 my-5"
                role="tablist"
                aria-label="Módulos técnicos de inspección"
              >
                {HERO_TECHNICAL_MODULES.map((mod) => {
                  const isActive = mod.id === activeModule.id;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedModuleId(mod.id)}
                      className={`py-2 px-2 text-[11px] font-medium whitespace-nowrap truncate transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-white text-[#0B1220] shadow-xs font-semibold'
                          : 'text-slate-600 hover:text-[#0B1220]'
                      }`}
                    >
                      {mod.tabLabel}
                    </button>
                  );
                })}
              </div>

              {/* Featured Specification Surface */}
              <div className="bg-white border border-slate-200 p-5 mb-4">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <BrandMark size="lg" variant="dark" />
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-slate-500 pt-1">
                    {activeModule.folio}
                  </span>
                </div>

                <h3 className="text-sm font-semibold uppercase tracking-[0.03em] text-[#0B1220] mb-2">
                  {activeModule.title}
                </h3>
                <p className="text-xs leading-[1.6] text-slate-600">
                  {activeModule.description}
                </p>
              </div>

              {/* Dual Technical Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                <div className="bg-white border border-slate-200 p-4">
                  <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-slate-400 mb-1.5">
                    Estándar
                  </p>
                  <p className="text-xs font-semibold text-[#0B1220] mb-0.5">
                    {activeModule.standardTitle}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {activeModule.standardDesc}
                  </p>
                </div>

                <div className="bg-white border border-slate-200 p-4">
                  <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-slate-400 mb-1.5">
                    Enfoque
                  </p>
                  <p className="text-xs font-semibold text-[#0B1220] mb-0.5">
                    {activeModule.focusTitle}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {activeModule.focusDesc}
                  </p>
                </div>
              </div>

              {/* Module Footer + Direct Action to Evaluator */}
              <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-[10px] font-mono tracking-[0.12em] uppercase text-slate-400">
                  <span>{activeModule.normativeBase}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{activeModule.registerCode}</span>
                </div>

                <button
                  type="button"
                  onClick={onOpenDictamenScreen}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0A36F7] hover:text-[#0028D6] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Evaluar NIF</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
