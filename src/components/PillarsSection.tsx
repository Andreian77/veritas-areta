import {
  ArrowRight,
  Building2,
  Calculator,
  ClipboardCheck,
  FileCheck2,
  Globe2,
  Scale,
} from 'lucide-react';
import {
  PRACTICE_PILLARS,
  type PracticeId,
  type PracticePillar,
} from '../data/firmData';

interface PillarsSectionProps {
  activePracticeId: PracticeId;
  onChangePracticeId: (id: PracticeId) => void;
  onOpenPillarModal: (pillar: PracticePillar) => void;
  onRequestDiagnosticForArea: (areaTitle: string) => void;
}

export function PillarsSection({
  activePracticeId,
  onChangePracticeId,
  onOpenPillarModal,
  onRequestDiagnosticForArea,
}: PillarsSectionProps) {
  const activePillar =
    PRACTICE_PILLARS.find((p) => p.id === activePracticeId) ??
    PRACTICE_PILLARS[0];

  const getIcon = (id: PracticeId) => {
    switch (id) {
      case 'corporativo':
        return <Scale className="w-4 h-4" aria-hidden="true" />;
      case 'contabilidad':
        return <Calculator className="w-4 h-4" aria-hidden="true" />;
      case 'cumplimiento':
        return <FileCheck2 className="w-4 h-4" aria-hidden="true" />;
      case 'consultoria':
        return <Globe2 className="w-4 h-4" aria-hidden="true" />;
      case 'auditoria':
        return <ClipboardCheck className="w-4 h-4" aria-hidden="true" />;
      case 'tramites':
        return <Building2 className="w-4 h-4" aria-hidden="true" />;
    }
  };

  return (
    <section
      id="especialidades"
      className="bg-[#F8FAFC] border-b border-slate-200 py-20 md:py-24"
    >
      <div className="max-w-[1220px] mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0A36F7] mb-3">
            Especialidades · Áreas de Práctica
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.2vw,2.75rem)] leading-[1.12] font-semibold text-[#0B1220] mb-4">
            Pilares de Intervención Estratégica
          </h2>
          <p className="text-base leading-[1.65] text-slate-600">
            Articulamos soluciones interdisciplinarias de alta exigencia en
            derecho corporativo, contabilidad, fiscalidad nacional e
            internacional, auditoría y gestión regulatoria.
          </p>
        </div>

        {/* 6-Area Navigable Selector Grid */}
        <div
          role="tablist"
          aria-label="Áreas de servicios de Veritas & Arete"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8"
        >
          {PRACTICE_PILLARS.map((pillar) => {
            const isActive = pillar.id === activePillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onChangePracticeId(pillar.id)}
                className={`text-left p-5 border transition-colors duration-150 flex flex-col justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A36F7] ${
                  isActive
                    ? 'bg-white border-[#0A36F7]'
                    : 'bg-white/75 border-slate-200 hover:bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-3 w-full">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-8 h-8 border flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? 'bg-[#0A36F7] border-[#0A36F7] text-white'
                          : 'bg-[#F8FAFC] border-slate-200 text-[#0A36F7]'
                      }`}
                    >
                      {getIcon(pillar.id)}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-slate-500">
                      {pillar.code}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-slate-400 tabular-nums shrink-0">
                    {String(pillar.services.length).padStart(2, '0')} servicios
                  </span>
                </div>

                <div>
                  <h3
                    className={`font-serif text-base md:text-[17px] font-semibold leading-snug ${
                      isActive ? 'text-[#0B1220]' : 'text-slate-800'
                    }`}
                  >
                    {pillar.title}
                  </h3>
                  {pillar.audience && (
                    <p className="text-[11px] text-slate-500 mt-1">
                      {pillar.audience}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Area Detailed Catalog Panel */}
        <div
          role="tabpanel"
          aria-label={activePillar.title}
          className="bg-white border border-slate-200 p-7 md:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Summary & Actions */}
            <div className="lg:col-span-4 lg:border-r lg:border-slate-200 lg:pr-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 border border-[#0A36F7]/20 bg-[#F8FAFC] text-[#0A36F7] flex items-center justify-center shrink-0">
                  {getIcon(activePillar.id)}
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#0A36F7]">
                    Área {activePillar.letter} · {activePillar.services.length} líneas de atención
                  </p>
                  <p className="text-xs text-slate-500">{activePillar.leadPartner}</p>
                </div>
              </div>

              <h3 className="font-serif text-2xl font-semibold text-[#0B1220] mb-3.5">
                {activePillar.title}
              </h3>

              {activePillar.audience && (
                <p className="text-xs font-medium text-slate-500 mb-3">
                  Enfoque: {activePillar.audience}
                </p>
              )}

              <p className="text-sm leading-[1.7] text-slate-600 mb-7">
                {activePillar.summary}
              </p>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => onRequestDiagnosticForArea(activePillar.title)}
                  className="w-full py-3 px-5 bg-[#0A36F7] hover:bg-[#0028D6] text-white text-xs font-semibold tracking-[0.1em] uppercase inline-flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A36F7]"
                >
                  <span>Solicitar Diagnóstico</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenPillarModal(activePillar)}
                  className="w-full py-3 px-5 bg-white hover:bg-slate-50 text-[#0B1220] border border-slate-300 hover:border-slate-400 text-xs font-semibold tracking-[0.1em] uppercase transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A36F7]"
                >
                  Marco Normativo y Alcance
                </button>
              </div>
            </div>

            {/* Right Services Catalog Grid */}
            <div className="lg:col-span-8">
              <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-slate-100">
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-slate-400">
                  Catálogo de Servicios · {activePillar.title}
                </p>
                <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                  {activePillar.letter}.01 – {activePillar.letter}.
                  {String(activePillar.services.length).padStart(2, '0')}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activePillar.services.map((service, idx) => (
                  <div
                    key={service.title}
                    className="bg-[#F8FAFC] border border-slate-200 p-5 flex flex-col justify-between"
                  >
                    <div>
                      <p className="font-mono text-[10px] font-medium tracking-[0.14em] uppercase text-[#0A36F7] mb-2 tabular-nums">
                        {activePillar.letter}.{String(idx + 1).padStart(2, '0')}
                      </p>
                      <h4 className="text-sm font-semibold text-[#0B1220] mb-2 leading-snug">
                        {service.title}
                      </h4>
                      <p className="text-xs leading-[1.65] text-slate-600">
                        {service.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
