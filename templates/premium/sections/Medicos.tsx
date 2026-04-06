import Image from 'next/image';
import type { Doctor } from '@/lib/types';

export default function Medicos({ doctors }: { doctors: Doctor[] }) {
  const visible = doctors.filter(d => d.show_on_site).sort((a, b) => a.display_order - b.display_order);
  if (!visible.length) return null;

  return (
    <section id="medicos" className="medicos" aria-labelledby="medicos-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Nossa Equipe</span>
          <h2 id="medicos-heading" className="section-title">Especialistas de Excelência</h2>
          <p>Profissionais com trajetórias excepcionais, dedicados ao seu cuidado.</p>
        </div>
        <div className="medicos-grid">
          {visible.map(doctor => (
            <article key={doctor.professional_id} className="medico-card">
              <div className="medico-photo-wrapper">
                {doctor.site_photo_url ? (
                  <Image src={doctor.site_photo_url} alt={`Foto de ${doctor.full_name}`} fill className="medico-photo" unoptimized sizes="(max-width: 640px) 100vw, 50vw" />
                ) : (
                  <div className="medico-placeholder" aria-hidden="true">👨‍⚕️</div>
                )}
              </div>
              <div className="medico-body">
                <h3>{doctor.full_name}</h3>
                <p className="medico-specialties">{doctor.specialties.join(' · ')}</p>
                <p className="medico-crm">CRM/{doctor.crm_state} {doctor.crm}</p>
                <div className="medico-divider" aria-hidden="true" />
                {doctor.site_bio && <p className="medico-bio">{doctor.site_bio}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
