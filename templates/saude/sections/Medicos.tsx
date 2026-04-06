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
          <h2 id="medicos-heading" className="section-title">Quem Cuida de Você</h2>
          <p>Profissionais comprometidos com seu bem-estar e com tratamento humanizado.</p>
        </div>
        <div className="medicos-grid">
          {visible.map(doctor => (
            <article key={doctor.professional_id} className="medico-card">
              <div className="medico-photo-ring">
                {doctor.site_photo_url ? (
                  <Image src={doctor.site_photo_url} alt={`Foto de ${doctor.full_name}`} fill className="medico-photo" unoptimized sizes="120px" />
                ) : (
                  <div className="medico-placeholder" aria-hidden="true">👨‍⚕️</div>
                )}
              </div>
              <h3>{doctor.full_name}</h3>
              <p className="medico-specialties">{doctor.specialties.join(' · ')}</p>
              <p className="medico-crm">CRM/{doctor.crm_state} {doctor.crm}</p>
              {doctor.site_bio && <p className="medico-bio">{doctor.site_bio}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
