import { useEffect } from 'react';
import { ArrowRight, Check, Scale, X } from 'lucide-react';
import { FIRM_CONTACT, type PracticePillar } from '../data/firmData';
import type { LegalModalType } from './Footer';

interface PracticeModalProps {
  pillar: PracticePillar | null;
  legalModal: LegalModalType | null;
  onClose: () => void;
  onRequestConsultation: (areaName: string) => void;
}

const LEGAL_CONTENT: Record<
  LegalModalType,
  {
    kicker: string;
    title: string;
    paragraphs: string[];
    highlights: { label: string; value: string }[];
  }
> = {
  nda: {
    kicker: 'Protocolo Fiduciario · Secreto Profesional',
    title: 'Convenio de Confidencialidad y No Divulgación (NDA)',
    paragraphs: [
      'Previo a la recepción de estados financieros, balanzas electrónicas, contratos societarios o expedientes ante el SAT, Veritas & Arete S.C. suscribe un Convenio Bilateral de Confidencialidad con vigencia indefinida respecto a secretos industriales, fiscales y patrimoniales.',
      'Toda documentación compartida se resguarda en repositorios cifrados con control de acceso exclusivo para el socio director y el equipo técnico asignado a la encomienda.',
    ],
    highlights: [
      {
        label: 'Base Jurídica',
        value: 'Secreto Profesional · Ley Reglamentaria Art. 5° Constitucional',
      },
      {
        label: 'Vigencia de Resguardo',
        value: 'Permanente durante y posterior a la relación profesional',
      },
    ],
  },
  privacy: {
    kicker: 'Protección de Datos Corporativos y Personales',
    title: 'Aviso de Privacidad Integral',
    paragraphs: [
      `Veritas & Arete S.C., con domicilio en ${FIRM_CONTACT.physicalAddress}, es responsable del tratamiento de los datos personales y corporativos recabados a través de nuestros canales de contacto.`,
      'La información proporcionada se utiliza exclusivamente para evaluar la viabilidad de asesoramiento jurídico, fiscal o contable, generar propuestas de servicios profesionales y cumplir con las obligaciones legales aplicables.',
    ],
    highlights: [
      {
        label: 'Derechos ARCO',
        value: `${FIRM_CONTACT.email} · Atención en máximo 5 días hábiles`,
      },
      {
        label: 'Transferencia a Terceros',
        value: 'Nula. Prohibida salvo mandato judicial ejecutoriado',
      },
    ],
  },
  terms: {
    kicker: 'Marco de Actuación Profesional',
    title: 'Términos de Servicio y Alcance Informativo',
    paragraphs: [
      'El contenido publicado en esta plataforma tiene carácter estrictamente informativo sobre las áreas de práctica de Veritas & Arete S.C. y no constituye por sí mismo una opinión jurídica o dictamen fiscal vinculante hasta en tanto exista un mandato formal suscrito.',
      'Los resultados del evaluador preliminar Dictamen & NIF representan una aproximación diagnóstica sujeta a verificación documental por parte de nuestros socios certificados.',
    ],
    highlights: [
      {
        label: 'Jurisdicción Aplicable',
        value: 'Leyes Federales de los Estados Unidos Mexicanos · Tribunales CDMX',
      },
      {
        label: 'Registro Profesional',
        value: 'Registro Colegio Fiscal VA-2026-MX',
      },
    ],
  },
  offices: {
    kicker: 'Presencia Ejecutiva',
    title: 'Oficinas Corporativas — Veritas & Arete',
    paragraphs: [
      'Nuestras sesiones presenciales con direcciones generales, consejos de administración y comités de auditoría se celebran previa cita confirmada en nuestra sede corporativa.',
    ],
    highlights: [
      {
        label: FIRM_CONTACT.addressLabel,
        value: FIRM_CONTACT.physicalAddress,
      },
      {
        label: 'Cobertura',
        value: FIRM_CONTACT.coverageNote,
      },
      {
        label: 'Horario de Atención',
        value: `${FIRM_CONTACT.schedule} (Citas Ejecutivas)`,
      },
    ],
  },
};

export function PracticeModal({
  pillar,
  legalModal,
  onClose,
  onRequestConsultation,
}: PracticeModalProps) {
  const isOpen = Boolean(pillar || legalModal);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B1220]/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-7 md:p-9 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana"
          className="absolute top-6 right-6 w-9 h-9 border border-slate-200 hover:border-slate-300 flex items-center justify-center text-slate-500 hover:text-[#0B1220] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {pillar ? (
          <div>
            <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#0A36F7] mb-2">
              {pillar.code} · {pillar.leadPartner}
            </p>
            <h3 className="font-serif text-2xl md:text-3xl font-semibold text-[#0B1220] mb-4 pr-10">
              {pillar.title}
            </h3>
            <p className="text-sm leading-[1.7] text-slate-600 mb-6">
              {pillar.summary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-6 border-y border-slate-200 mb-6">
              <div>
                <h4 className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#0B1220] mb-3 flex items-center gap-2">
                  <Scale className="w-3.5 h-3.5 text-[#0A36F7]" aria-hidden="true" />
                  <span>Marco Normativo</span>
                </h4>
                <ul className="space-y-2 text-xs text-slate-600">
                  {pillar.regulatoryScope.map((item) => (
                    <li key={item} className="leading-[1.55]">
                      · {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#0B1220] mb-3">
                  Servicios Incluidos
                </h4>
                <ul className="space-y-2.5 text-xs text-slate-700">
                  {pillar.services.map((item) => (
                    <li key={item.title} className="flex items-start gap-2">
                      <Check
                        className="w-3.5 h-3.5 text-[#0A36F7] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="leading-[1.55]">{item.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-[#F8FAFC] border border-slate-200 p-5 mb-7">
              <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-slate-400 mb-1.5">
                Precedente Técnico Representativo
              </p>
              <p className="text-xs text-slate-600 mb-2">
                <strong className="font-semibold text-[#0B1220]">
                  Situación:{' '}
                </strong>
                {pillar.caseExample.context}
              </p>
              <p className="text-xs text-[#0B1220]">
                <strong className="font-semibold text-[#0A36F7]">
                  Resolución:{' '}
                </strong>
                {pillar.caseExample.outcome}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 border border-slate-300 hover:border-slate-400 text-xs font-semibold tracking-[0.08em] uppercase text-[#0B1220] transition-colors cursor-pointer"
              >
                Cerrar
              </button>
              <button
                type="button"
                onClick={() => onRequestConsultation(pillar.title)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#0A36F7] hover:bg-[#0028D6] text-white text-xs font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer"
              >
                <span>Solicitar Diagnóstico en esta Práctica</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : legalModal ? (
          <div>
            <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#0A36F7] mb-2">
              {LEGAL_CONTENT[legalModal].kicker}
            </p>
            <h3 className="font-serif text-2xl font-semibold text-[#0B1220] mb-5 pr-10">
              {LEGAL_CONTENT[legalModal].title}
            </h3>

            <div className="space-y-4 text-sm leading-[1.7] text-slate-600 mb-6">
              {LEGAL_CONTENT[legalModal].paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="space-y-3 border-t border-slate-200 pt-5 mb-7">
              {LEGAL_CONTENT[legalModal].highlights.map((item) => (
                <div
                  key={item.label}
                  className="bg-[#F8FAFC] border border-slate-200 p-4"
                >
                  <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-slate-400 mb-1">
                    {item.label}
                  </p>
                  <p className="text-xs font-medium text-[#0B1220]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 bg-[#0B1220] hover:bg-slate-800 text-white text-xs font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer"
              >
                Entendido
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
