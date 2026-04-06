import type { ClinicData } from '@/lib/types';

interface StatsProps {
  clinic: ClinicData;
}

function calcAge(foundedYear: string): string {
  const year = parseInt(foundedYear, 10);
  if (!year) return '--';
  return String(new Date().getFullYear() - year) + '+';
}

export default function Stats({ clinic }: StatsProps) {
  const { config, doctors } = clinic;

  const visibleDoctors = doctors.filter((d) => d.show_on_site);
  const specialties = Array.from(new Set(visibleDoctors.flatMap((d) => d.specialties)));

  const stats = [
    { value: calcAge(config.founded_year), label: 'Anos de experiência' },
    { value: String(visibleDoctors.length), label: 'Especialistas' },
    { value: String(specialties.length), label: 'Especialidades' },
    { value: '24h', label: 'Agendamento online' },
  ];

  return (
    <section className="stats-bar" aria-label="Números da clínica">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat) => (
            <div key={stat.label} className="stat-item">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
