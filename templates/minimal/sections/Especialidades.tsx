import type { Doctor } from '@/lib/types';
import { getSpecialtyIcon } from '@/lib/specialtyIcons';

export default function Especialidades({ doctors }: { doctors: Doctor[] }) {
  const specialties = Array.from(new Set(doctors.filter(d => d.show_on_site).flatMap(d => d.specialties)));
  if (!specialties.length) return null;
  return (
    <section id="especialidades" className="especialidades" aria-labelledby="esp-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Áreas de atuação</span>
          <h2 id="esp-heading" className="section-title">Especialidades</h2>
          <p>Diagnóstico preciso e tratamento especializado em cada área.</p>
        </div>
        <ul className="especialidades-list" role="list">
          {specialties.map(name => (
            <li key={name} className="especialidade-row">
              <span className="especialidade-icon" aria-hidden="true">{getSpecialtyIcon(name)}</span>
              <span className="especialidade-name">{name}</span>
              <span className="especialidade-arrow" aria-hidden="true">→</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
