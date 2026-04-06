import Image from 'next/image';
import type { ClinicData } from '@/lib/types';

function calcAge(y: string) {
  const n = parseInt(y, 10);
  return n ? String(new Date().getFullYear() - n) + '+' : '--';
}

export default function Hero({ clinic }: { clinic: ClinicData }) {
  const { config } = clinic;
  return (
    <section id="hero" className="hero" aria-labelledby="hero-heading">
      <div className="container hero-inner">
        <div>
          {config.tagline && (
            <div className="hero-eyebrow" aria-hidden="true">
              <span>🌿</span>
              {config.tagline}
            </div>
          )}
          <h1 id="hero-heading" className="hero-title">{config.hero_title}</h1>
          <p className="hero-subtitle">{config.hero_subtitle}</p>
          <div className="hero-actions">
            <a href="#agendamento" className="btn-primary">{config.hero_cta || 'Agendar Consulta'}</a>
            {config.phone && (
              <a href={`tel:${config.phone.replace(/\D/g,'')}`} className="btn-outline">Ligar agora</a>
            )}
          </div>
          <div className="hero-features">
            {['Atendimento humanizado', 'Equipe especializada', 'Agendamento online 24h'].map(f => (
              <span key={f} className="hero-feature">
                <span className="hero-feature-dot" aria-hidden="true" />
                {f}
              </span>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-img-wrapper">
            {config.hero_image_url ? (
              <Image src={config.hero_image_url} alt={`${config.site_name}`} fill className="hero-img" priority unoptimized sizes="(max-width: 768px) 100vw, 50vw" />
            ) : (
              <img src="/images/placeholder-hero.svg" alt="" className="hero-img" aria-hidden="true" />
            )}
          </div>
          {config.business_hours && (
            <div className="hero-card hero-card--bottom" aria-hidden="true">
              <span className="hero-card-icon">🕐</span>
              <div>
                <small>Atendimento</small>
                <p>{config.business_hours.split('\n')[0]}</p>
              </div>
            </div>
          )}
          {config.founded_year && (
            <div className="hero-card hero-card--top" aria-hidden="true">
              <span className="hero-card-icon">⭐</span>
              <div>
                <small>Experiência</small>
                <p>{calcAge(config.founded_year)} anos</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
