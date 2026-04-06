import Image from 'next/image';
import type { Doctor } from '@/lib/types';

interface MedicosProps {
  doctors: Doctor[];
}

export default function Medicos({ doctors }: MedicosProps) {
  const visible = doctors
    .filter((d) => d.show_on_site)
    .sort((a, b) => a.display_order - b.display_order);

  if (visible.length === 0) return null;

  return (
    <section id="medicos" className="medicos" aria-labelledby="medicos-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Nossa Equipe</span>
          <h2 id="medicos-heading" className="section-title">Conheça Nossos Médicos</h2>
          <p>Profissionais experientes, com formação de excelência e compromisso com o seu bem-estar.</p>
        </div>

        <div className="medicos-grid">
          {visible.map((doctor) => (
            <article key={doctor.professional_id} className="medico-card">
              {doctor.site_photo_url ? (
                <Image
                  src={doctor.site_photo_url}
                  alt={`Foto de ${doctor.full_name}`}
                  width={100}
                  height={100}
                  className="medico-photo"
                  unoptimized
                />
              ) : (
                <div className="medico-placeholder" aria-hidden="true">👨‍⚕️</div>
              )}

              <div className="medico-info">
                <h3>{doctor.full_name}</h3>
                <p className="medico-specialties">
                  {doctor.specialties.join(' · ')}
                </p>
                <p className="medico-crm">
                  CRM/{doctor.crm_state} {doctor.crm}
                </p>
                {doctor.site_bio && (
                  <p className="medico-bio">{doctor.site_bio}</p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
