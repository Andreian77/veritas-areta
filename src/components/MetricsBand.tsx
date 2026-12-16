const METRICS = [
  {
    value: '+15 Años',
    label: 'Trayectoria institucional',
  },
  {
    value: '100%',
    label: 'Cumplimiento y blindaje',
  },
  {
    value: '360°',
    label: 'Asesoría interdisciplinaria',
  },
  {
    value: '1 : 1',
    label: 'Atención ejecutiva directa',
  },
];

export function MetricsBand() {
  return (
    <section
      aria-label="Indicadores institucionales"
      className="bg-[#0A36F7] text-white py-14 md:py-16"
    >
      <div className="max-w-[1220px] mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/20">
          {METRICS.map((item, idx) => (
            <div
              key={item.label}
              className={`flex flex-col items-center justify-center text-center px-4 py-6 lg:py-2 ${
                idx % 2 === 1 ? 'border-l border-white/20 lg:border-l-0' : ''
              }`}
            >
              <p className="font-sans text-3xl md:text-4xl lg:text-[42px] font-bold tracking-tight tabular-nums mb-2">
                {item.value}
              </p>
              <p className="text-[10px] md:text-[11px] font-semibold tracking-[0.16em] uppercase text-white/85">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
