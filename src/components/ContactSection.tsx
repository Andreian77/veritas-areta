import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Lock,
  Mail,
  MapPin,
} from 'lucide-react';
import { CONSULTATION_AREAS, FIRM_CONTACT } from '../data/firmData';

export interface PrefillContactData {
  area?: string;
  notes?: string;
}

interface ContactSectionProps {
  prefill?: PrefillContactData | null;
  onOpenNdaModal: () => void;
  onOpenPrivacyModal: () => void;
}

interface FormState {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  area: string;
  description: string;
}

interface FormErrors {
  fullName?: string;
  company?: string;
  email?: string;
  phone?: string;
  area?: string;
}

export function ContactSection({
  prefill,
  onOpenNdaModal,
  onOpenPrivacyModal,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    area: '',
    description: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedFolio, setSubmittedFolio] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (prefill) {
      setForm((prev) => ({
        ...prev,
        area: prefill.area ?? prev.area,
        description: prefill.notes ?? prev.description,
      }));
      setSubmittedFolio(null);
    }
  }, [prefill]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 3) {
      nextErrors.fullName = 'Ingrese su nombre completo o cargo.';
    }
    if (!form.company.trim()) {
      nextErrors.company = 'Indique la empresa o razón social.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Ingrese un correo electrónico institucional válido.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 8) {
      nextErrors.phone = 'Ingrese un teléfono directo válido (mín. 8 dígitos).';
    }
    if (!form.area) {
      nextErrors.area = 'Seleccione un área de práctica estratégica.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedFolio(`VA-DIAG-2026-${randomCode}`);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(FIRM_CONTACT.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleResetForm = () => {
    setForm({
      fullName: '',
      company: '',
      email: '',
      phone: '',
      area: '',
      description: '',
    });
    setErrors({});
    setSubmittedFolio(null);
  };

  return (
    <section
      id="contacto"
      className="bg-[#F8FAFC] border-b border-slate-200 py-20 md:py-24"
    >
      <div className="max-w-[1220px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Executive Channels */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0A36F7] mb-3">
              Contacto Directo
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.2vw,2.75rem)] leading-[1.1] font-semibold text-[#0B1220] mb-4">
              Agende una Sesión Estratégica
            </h2>
            <p className="text-sm md:text-[15px] leading-[1.68] text-slate-600 mb-8">
              Atención ejecutiva para directores generales, comités de auditoría
              y accionistas. Sus datos están protegidos bajo estricto secreto
              profesional.
            </p>

            <div className="space-y-3.5 mb-5">
              {/* Location Card */}
              <div className="bg-white border border-slate-200 p-4 flex items-start gap-4">
                <div className="w-10 h-10 border border-slate-200 bg-[#F8FAFC] text-[#0A36F7] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-slate-400 mb-0.5">
                    {FIRM_CONTACT.addressLabel}
                  </p>
                  <p className="text-sm font-semibold text-[#0B1220] leading-snug">
                    {FIRM_CONTACT.physicalAddress}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {FIRM_CONTACT.coverageNote}
                  </p>
                </div>
              </div>

              {/* Email Card */}
              <div className="bg-white border border-slate-200 p-4 flex items-start justify-between gap-3">
                <div className="flex items-start gap-4 min-w-0">
                  <div className="w-10 h-10 border border-slate-200 bg-[#F8FAFC] text-[#0A36F7] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-slate-400 mb-0.5">
                      Correo Institucional
                    </p>
                    <a
                      href={`mailto:${FIRM_CONTACT.email}`}
                      className="text-sm font-semibold text-[#0B1220] hover:text-[#0A36F7] transition-colors truncate block"
                    >
                      {FIRM_CONTACT.email}
                    </a>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Respuesta prioritaria en &lt; 4 horas hábiles · {FIRM_CONTACT.schedule}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copiar correo institucional"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-slate-200 hover:border-slate-300 text-[11px] font-medium text-slate-600 hover:text-[#0B1220] transition-colors shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      <span className="text-emerald-700">Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* NDA Preview Trigger */}
            <button
              type="button"
              onClick={onOpenNdaModal}
              className="w-full text-left bg-white hover:bg-slate-50 border border-slate-200 p-4 flex items-start gap-3.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A36F7]"
            >
              <Lock
                className="w-4 h-4 text-slate-500 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs leading-[1.6] text-slate-600">
                  Convenio de Confidencialidad y No Divulgación (NDA) disponible de
                  manera previa a la sesión de diagnóstico inicial.
                </p>
                <span className="inline-block mt-1 text-[11px] font-semibold text-[#0A36F7] uppercase tracking-[0.1em]">
                  Consultar Cláusulas NDA →
                </span>
              </div>
            </button>
          </div>

          {/* Right Column: Confidential Intake Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 p-7 md:p-9">
              <div className="pb-6 mb-6 border-b border-slate-100">
                <h3 className="font-serif text-xl font-semibold text-[#0B1220] mb-1">
                  Formulario de Contacto Confidencial
                </h3>
                <p className="text-xs text-slate-500">
                  Complete los datos corporativos para canalizarlo con el socio de
                  práctica correspondiente.
                </p>
              </div>

              {submittedFolio ? (
                <div
                  role="status"
                  className="py-8 space-y-6"
                >
                  <div className="bg-[#F8FAFC] border border-slate-200 p-6">
                    <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#0A36F7] mb-2">
                      Solicitud Registrada bajo Secreto Profesional
                    </p>
                    <h4 className="font-serif text-2xl font-semibold text-[#0B1220] mb-3">
                      Canalización Confirmada
                    </h4>
                    <p className="text-sm leading-[1.65] text-slate-600 mb-5">
                      Estimado(a){' '}
                      <span className="font-semibold text-[#0B1220]">
                        {form.fullName}
                      </span>
                      , su solicitud para{' '}
                      <span className="font-semibold text-[#0B1220]">
                        {form.company}
                      </span>{' '}
                      ha sido asignada al área de{' '}
                      <span className="font-semibold text-[#0B1220]">
                        {form.area}
                      </span>
                      . Un socio titular se comunicará al correo{' '}
                      <span className="font-medium text-[#0B1220]">{form.email}</span>{' '}
                      en menos de 4 horas hábiles.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200 text-xs">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.14em] text-slate-400 block mb-1">
                          Folio de Seguimiento
                        </span>
                        <span className="font-mono font-semibold text-[#0B1220] tabular-nums">
                          {submittedFolio}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.14em] text-slate-400 block mb-1">
                          Estatus de Resguardo
                        </span>
                        <span className="font-medium text-emerald-700">
                          Encriptado · Protocolo NDA Activo
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="px-5 py-3 border border-slate-300 hover:border-slate-400 text-xs font-semibold tracking-[0.08em] uppercase text-[#0B1220] transition-colors cursor-pointer"
                    >
                      Enviar Nueva Consulta
                    </button>
                    <button
                      type="button"
                      onClick={onOpenNdaModal}
                      className="px-5 py-3 bg-[#0A36F7] hover:bg-[#0028D6] text-white text-xs font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer"
                    >
                      Revisar Convenio NDA
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="va-fullName"
                        className="block text-[10px] font-semibold tracking-[0.14em] uppercase text-slate-600 mb-2"
                      >
                        Nombre Completo *
                      </label>
                      <input
                        id="va-fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => {
                          setForm((f) => ({ ...f, fullName: e.target.value }));
                          if (errors.fullName)
                            setErrors((err) => ({ ...err, fullName: undefined }));
                        }}
                        placeholder="Lic. Roberto Morales"
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border text-[#0B1220] placeholder:text-slate-400 focus:outline-none focus:border-[#0A36F7] transition-colors ${
                          errors.fullName ? 'border-red-600' : 'border-slate-200'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-red-700">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="va-company"
                        className="block text-[10px] font-semibold tracking-[0.14em] uppercase text-slate-600 mb-2"
                      >
                        Empresa o Razón Social *
                      </label>
                      <input
                        id="va-company"
                        type="text"
                        value={form.company}
                        onChange={(e) => {
                          setForm((f) => ({ ...f, company: e.target.value }));
                          if (errors.company)
                            setErrors((err) => ({ ...err, company: undefined }));
                        }}
                        placeholder="Grupo Industrial S.A. de C.V."
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border text-[#0B1220] placeholder:text-slate-400 focus:outline-none focus:border-[#0A36F7] transition-colors ${
                          errors.company ? 'border-red-600' : 'border-slate-200'
                        }`}
                      />
                      {errors.company && (
                        <p className="mt-1.5 text-xs text-red-700">
                          {errors.company}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="va-email"
                        className="block text-[10px] font-semibold tracking-[0.14em] uppercase text-slate-600 mb-2"
                      >
                        Correo Electrónico Institucional *
                      </label>
                      <input
                        id="va-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((f) => ({ ...f, email: e.target.value }));
                          if (errors.email)
                            setErrors((err) => ({ ...err, email: undefined }));
                        }}
                        placeholder="direccion@empresa.com"
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border text-[#0B1220] placeholder:text-slate-400 focus:outline-none focus:border-[#0A36F7] transition-colors ${
                          errors.email ? 'border-red-600' : 'border-slate-200'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="va-phone"
                        className="block text-[10px] font-semibold tracking-[0.14em] uppercase text-slate-600 mb-2"
                      >
                        Teléfono Móvil / Directo *
                      </label>
                      <input
                        id="va-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm((f) => ({ ...f, phone: e.target.value }));
                          if (errors.phone)
                            setErrors((err) => ({ ...err, phone: undefined }));
                        }}
                        placeholder="55 1234 5678"
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border text-[#0B1220] placeholder:text-slate-400 tabular-nums focus:outline-none focus:border-[#0A36F7] transition-colors ${
                          errors.phone ? 'border-red-600' : 'border-slate-200'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="va-area"
                      className="block text-[10px] font-semibold tracking-[0.14em] uppercase text-slate-600 mb-2"
                    >
                      Área de Asesoría Requerida *
                    </label>
                    <select
                      id="va-area"
                      value={form.area}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, area: e.target.value }));
                        if (errors.area)
                          setErrors((err) => ({ ...err, area: undefined }));
                      }}
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border text-[#0B1220] focus:outline-none focus:border-[#0A36F7] transition-colors ${
                        errors.area ? 'border-red-600' : 'border-slate-200'
                      }`}
                    >
                      <option value="">
                        Seleccione un área de práctica estratégica
                      </option>
                      {CONSULTATION_AREAS.map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                    </select>
                    {errors.area && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.area}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="va-description"
                      className="block text-[10px] font-semibold tracking-[0.14em] uppercase text-slate-600 mb-2"
                    >
                      Descripción Breve de la Consulta
                    </label>
                    <textarea
                      id="va-description"
                      rows={4}
                      value={form.description}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, description: e.target.value }))
                      }
                      placeholder="Detalles sobre operaciones, auditorías pendientes o estructuración requerida..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 text-[#0B1220] placeholder:text-slate-400 focus:outline-none focus:border-[#0A36F7] transition-colors resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 bg-[#0A36F7] hover:bg-[#0028D6] text-white text-xs font-semibold tracking-[0.12em] uppercase inline-flex items-center justify-center gap-2.5 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A36F7]"
                  >
                    <span>Enviar Solicitud Confidencial</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <p className="text-[11px] leading-[1.6] text-slate-400 text-center pt-1">
                    Al enviar este formulario acepta los términos de nuestro{' '}
                    <button
                      type="button"
                      onClick={onOpenPrivacyModal}
                      className="underline hover:text-slate-600 cursor-pointer"
                    >
                      Aviso de Privacidad
                    </button>
                    . Sus datos nunca serán compartidos con terceros y son
                    resguardados bajo secreto profesional fiduciario.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
