import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { FIRM_CONTACT, HERO_VIDEO_CONFIG } from '../data/firmData';

interface HeroVideoSectionProps {
  videoSrc?: string;
  posterSrc?: string;
  onExploreServices: () => void;
  onRequestDiagnostic: () => void;
}

export function HeroVideoSection({
  videoSrc = HERO_VIDEO_CONFIG.src,
  posterSrc = HERO_VIDEO_CONFIG.poster,
  onExploreServices,
  onRequestDiagnostic,
}: HeroVideoSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const [videoUnavailable, setVideoUnavailable] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (prefersReducedMotion) {
      videoEl.pause();
      setIsPlaying(false);
    }
  }, []);

  const handleTogglePlayback = () => {
    const videoEl = videoRef.current;
    if (!videoEl || videoUnavailable) {
      setIsPlaying((prev) => !prev);
      return;
    }

    if (videoEl.paused) {
      videoEl
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      videoEl.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="firma"
      aria-label="Presentación de Veritas y Areté"
      className="relative w-full min-h-[78vh] md:min-h-[85vh] bg-[#090E1A] text-white overflow-hidden flex items-end md:items-center border-b border-slate-800"
    >
      {/* Respaldo visual / Poster de alta resolución */}
      <img
        src={posterSrc}
        alt="Sala ejecutiva corporativa de Veritas y Areté"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center select-none"
      />

      {/* Video de fondo configurable (local o URL externa) */}
      {!videoUnavailable && videoSrc && (
        <video
          ref={videoRef}
          src={videoSrc}
          poster={posterSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          onCanPlay={() => setVideoReady(true)}
          onError={() => {
            setVideoUnavailable(true);
            setVideoReady(false);
          }}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Capa oscura semitransparente para contraste WCAG AA */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#090E1A]/95 via-[#090E1A]/70 to-[#090E1A]/75"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#090E1A]/85 via-[#090E1A]/45 to-transparent"
      />

      {/* Botón discreto Pausar / Reproducir en esquina superior derecha */}
      <div className="absolute top-5 right-6 z-20">
        <button
          type="button"
          onClick={handleTogglePlayback}
          aria-pressed={!isPlaying}
          aria-label={
            isPlaying ? 'Pausar video de fondo' : 'Reproducir video de fondo'
          }
          className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#090E1A]/75 hover:bg-[#090E1A]/95 text-white/90 hover:text-white border border-white/20 backdrop-blur-sm text-[11px] font-medium tracking-[0.1em] uppercase transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {isPlaying ? (
            <>
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Pausar</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reproducir</span>
            </>
          )}
        </button>
      </div>

      {/* Contenido editorial principal */}
      <div className="relative z-10 w-full max-w-[1220px] mx-auto px-6 py-20 md:py-24">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#93C5FD] mb-5">
            Veritas y Areté · Firma Legal, Fiscal y Contable
          </p>

          <h1 className="font-serif text-[clamp(2.35rem,4.6vw,4.1rem)] leading-[1.06] tracking-[-0.02em] font-semibold text-white mb-6">
            Rigor jurídico y{' '}
            <span className="italic text-[#60A5FA] font-medium">
              precisión financiera
            </span>{' '}
            para decisiones corporativas trascendentes.
          </h1>

          <p className="text-base md:text-lg leading-[1.68] text-slate-200 max-w-2xl mb-9">
            Acompañamos a consejos de administración, direcciones generales y
            empresas en crecimiento mediante soluciones integrales en derecho
            corporativo, contabilidad, estrategia fiscal, auditoría y gestión
            regulatoria.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-12">
            <button
              type="button"
              onClick={onExploreServices}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#0A36F7] hover:bg-[#0028D6] text-white text-xs font-semibold tracking-[0.1em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Explorar Servicios</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onRequestDiagnostic}
              className="inline-flex items-center justify-center px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-xs text-xs font-semibold tracking-[0.1em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Solicitar Diagnóstico
            </button>
          </div>

          <div className="pt-7 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-slate-400 mb-1">
                Protocolo
              </p>
              <p className="text-sm font-medium text-white">
                Confidencialidad NDA
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-slate-400 mb-1">
                Acreditación
              </p>
              <p className="text-sm font-medium text-white">
                Normativa NIF &amp; SAT
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-slate-400 mb-1">
                Ubicación
              </p>
              <p className="text-sm font-medium text-white truncate">
                {FIRM_CONTACT.physicalAddress}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
