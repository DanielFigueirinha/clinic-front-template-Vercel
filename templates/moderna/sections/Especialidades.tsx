import type { Doctor } from '@/lib/types';
import { getSpecialtyIcon } from '@/lib/specialtyIcons';

interface EspecialidadesProps {
  doctors: Doctor[];
}

export default function Especialidades({ doctors }: EspecialidadesProps) {
  const specialties = Array.from(
    new Set(
      doctors
        .filter((d) => d.show_on_site)
        .flatMap((d) => d.specialties),
    ),
  );

  if (specialties.length === 0) return null;

  return (
    <section id="especialidades" className="especialidades" aria-labelledby="esp-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-label">O que tratamos</span>
          <h2 id="esp-heading" className="section-title">Nossas Especialidades</h2>
          <p>Nossa equipe oferece atendimento em diversas especialidades médicas com tecnologia e cuidado humanizado.</p>
        </div>

        <div className="especialidades-grid">
          {specialties.map((name) => (
            <div key={name} className="especialidade-card">
              <span className="especialidade-icon" aria-hidden="true">
                {getSpecialtyIcon(name)}
              </span>
              <h3>{name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
