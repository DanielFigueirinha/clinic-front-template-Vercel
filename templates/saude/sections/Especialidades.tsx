import type { Doctor } from '@/lib/types';
import { getSpecialtyIcon } from '@/lib/specialtyIcons';

export default function Especialidades({ doctors }: { doctors: Doctor[] }) {
  const specialties = Array.from(new Set(doctors.filter(d => d.show_on_site).flatMap(d => d.specialties)));
  if (!specialties.length) return null;
  return (
    <section id="especialidades" className="especialidades" aria-labelledby="esp-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Especialidades</span>
          <h2 id="esp-heading" className="section-title">Como Podemos Ajudar</h2>
          <p>Cuidamos da sua saúde com uma equipe multidisciplinar, atenta e acolhedora.</p>
        </div>
        <div className="especialidades-grid">
          {specialties.map(name => (
            <div key={name} className="especialidade-card">
              <div className="especialidade-icon-wrap" aria-hidden="true">
                {getSpecialtyIcon(name)}
              </div>
              <h3>{name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
