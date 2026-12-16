import { MapPin } from 'lucide-react';
import { BrandMark } from './BrandMark';
import {
  FIRM_CONTACT,
  PRACTICE_PILLARS,
  type PracticePillar,
} from '../data/firmData';

export type LegalModalType = 'privacy' | 'terms' | 'offices' | 'nda';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onSelectPillar: (pillar: PracticePillar) => void;
  onOpenDictamen: () => void;
  onOpenLegalModal: (type: LegalModalType) => void;
}

export function Footer({
  onNavigateSection,
  onSelectPillar,
  onOpenDictamen,
  onOpenLegalModal,
}: FooterProps) {
  return (
    <footer className="bg-[#090E1A] text-slate-300 pt-16 pb-10">
      <div className="max-w-[1220px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Col 1: Brand Summary & Physical Address */}
          <div className="md:col-span-5 pr-4">
            <div className="flex items-center gap-4 mb-5">
              <BrandMark size="md" variant="light" />
              <div>
                <p className="text-sm font-semibold tracking-[0.14em] uppercase text-white">
                  Veritas &amp; Arete
                </p>
                <p className="text-[10px] tracking-[0.16em] uppercase text-slate-400">
                  Legal · Fiscal · Contable
                </p>
              </div>
            </div>

            <p className="text-xs leading-[1.75] text-slate-400 max-w-sm mb-5">
              Firma especializada en resolver contingencias complejas mediante el
              rigor jurídico, la técnica contable y el blindaje tributario de
              nivel corporativo.
            </p>

            <div className="border-t border-white/10 pt-4 mb-4 max-w-sm space-y-2.5">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-slate-400 mb-1 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
                  <span>{FIRM_CONTACT.addressLabel}</span>
                </p>
                <p className="text-xs text-white font-medium leading-relaxed">
                  {FIRM_CONTACT.physicalAddress}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-slate-400 mb-1">
                  Correo Institucional
                </p>
                <a
                  href={`mailto:${FIRM_CONTACT.email}`}
                  className="text-xs text-[#93C5FD] hover:text-white transition-colors font-medium"
                >
                  {FIRM_CONTACT.email}
                </a>
              </div>
            </div>

            <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-slate-500 tabular-nums">
              Registro Colegio Fiscal · VA-2026-MX
            </p>
          </div>

          {/* Col 2: Áreas de Práctica (A-F) */}
          <div className="md:col-span-3">
            <h4 className="text-[10px] font-semibold tracking-[0.18em] uppercase text-white mb-5">
              Áreas de Servicio
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {PRACTICE_PILLARS.map((pillar) => (
                <li key={pillar.id}>
                  <button
                    type="button"
                    onClick={() => onSelectPillar(pillar)}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    {pillar.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Institucional */}
          <div className="md:col-span-2">
            <h4 className="text-[10px] font-semibold tracking-[0.18em] uppercase text-white mb-5">
              Institucional
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('firma')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  La Firma
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('metodologia')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Metodología
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenDictamen}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Evaluador Dictamen &amp; NIF
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegalModal('offices')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Ubicación y Horarios
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('contacto')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contacto Privado
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Valores */}
          <div className="md:col-span-2">
            <h4 className="text-[10px] font-semibold tracking-[0.18em] uppercase text-white mb-5">
              Valores
            </h4>
            <p className="font-serif italic text-base text-white mb-2">
              “Veritas et Areté”
            </p>
            <p className="text-xs leading-[1.65] text-slate-400">
              La verdad en la precisión de los números y la virtud en la defensa
              de la ley.
            </p>
          </div>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© 2026 Veritas &amp; Arete S.C. Todos los derechos reservados.</p>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegalModal('privacy')}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              Aviso de Privacidad
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalModal('terms')}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              Términos de Servicio
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalModal('offices')}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              Dirección
            </button>
            <span className="font-serif italic text-slate-400">
              Excelencia y Verdad Jurisdiccional
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
