import type { ClinicData } from '@/lib/types';

function calcAge(y: string) {
  const n = parseInt(y, 10);
  return n ? String(new Date().getFullYear() - n) + '+' : '--';
}

export default function Stats({ clinic }: { clinic: ClinicData }) {
  const { config, doctors } = clinic;
  const visible = doctors.filter(d => d.show_on_site);
  const spc = Array.from(new Set(visible.flatMap(d => d.specialties)));
  return (
    <section className="stats-bar" aria-label="Números da clínica">
      <div className="container">
        <div className="stats-grid">
          {[
            { value: calcAge(config.founded_year), label: 'Anos cuidando de você' },
            { value: String(visible.length), label: 'Especialistas' },
            { value: String(spc.length), label: 'Especialidades' },
            { value: '24h', label: 'Agendamento online' },
          ].map(s => (
            <div key={s.label} className="stat-item">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
