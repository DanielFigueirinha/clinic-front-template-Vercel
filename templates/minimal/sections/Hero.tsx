import Image from 'next/image';
import type { ClinicData } from '@/lib/types';

function calcAge(y: string) {
  const n = parseInt(y, 10);
  return n ? String(new Date().getFullYear() - n) + '+' : '--';
}

export default function Hero({ clinic }: { clinic: ClinicData }) {
  const { config, doctors } = clinic;
  const visibleDoctors = doctors.filter(d => d.show_on_site);

  return (
    <section id="hero" className="hero" aria-labelledby="hero-heading">
      <div className="container hero-inner">
        <div>
          <h1 id="hero-heading" className="hero-title">
            {config.hero_title}
          </h1>
          <p className="hero-subtitle">{config.hero_subtitle}</p>
          <div className="hero-actions">
            <a href="#agendamento" className="btn-primary">{config.hero_cta || 'Agendar Consulta'}</a>
            {config.phone && (
              <a href={`tel:${config.phone.replace(/\D/g,'')}`} className="btn-outline">{config.phone}</a>
            )}
          </div>
          <div className="hero-trust" aria-label="Sinais de confiança">
            {['Sem fila de espera', 'Agendamento online 24h', 'Resultado em até 24h'].map(item => (
              <span key={item} className="hero-trust-item">
                <span className="hero-trust-check" aria-hidden="true">
                  <svg viewBox="0 0 12 10"><polyline points="1,5 4,8 11,1" /></svg>
                </span>
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-img-wrapper">
            {config.hero_image_url ? (
              <Image src={config.hero_image_url} alt={config.site_name} fill className="hero-img" priority unoptimized sizes="(max-width: 768px) 100vw, 50vw" />
            ) : (
              <img src="/images/placeholder-hero.svg" alt="" className="hero-img" aria-hidden="true" />
            )}
          </div>

          {/* Trust cards flutuantes */}
          <div className="trust-cards" aria-hidden="true">
            {config.founded_year && (
              <div className="trust-card">
                <span className="trust-card-icon">⭐</span>
                <div>
                  <small>Anos de experiência</small>
                  <p>{calcAge(config.founded_year)} anos</p>
                </div>
              </div>
            )}
            {visibleDoctors.length > 0 && (
              <div className="trust-card">
                <span className="trust-card-icon">👨‍⚕️</span>
                <div>
                  <small>Especialistas</small>
                  <p>{visibleDoctors.length} médico{visibleDoctors.length !== 1 ? 's' : ''}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
