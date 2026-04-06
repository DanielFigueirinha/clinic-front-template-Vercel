import Image from 'next/image';
import type { ClinicData } from '@/lib/types';

interface HeroProps {
  clinic: ClinicData;
}

export default function Hero({ clinic }: HeroProps) {
  const { config } = clinic;

  return (
    <section id="hero" className="hero" aria-labelledby="hero-heading">
      {/* Background */}
      <div className="hero-bg">
        {config.hero_image_url ? (
          <Image
            src={config.hero_image_url}
            alt={`${config.site_name}`}
            fill
            className="hero-bg-img"
            priority
            unoptimized
            sizes="100vw"
          />
        ) : (
          <img src="/images/placeholder-hero.svg" alt="" className="hero-bg-img" aria-hidden="true" />
        )}
        <div className="hero-overlay" aria-hidden="true" />
      </div>

      {/* Content */}
      <div className="container">
        <div className="hero-content">
          {config.tagline && (
            <span className="hero-eyebrow">{config.tagline}</span>
          )}

          <h1 id="hero-heading" className="hero-title">
            {config.hero_title}
          </h1>

          <p className="hero-subtitle">{config.hero_subtitle}</p>

          <div className="hero-actions">
            <a href="#agendamento" className="btn-primary">
              {config.hero_cta || 'Agendar Consulta'}
            </a>
            {config.phone && (
              <a href={`tel:${config.phone.replace(/\D/g,'')}`} className="btn-outline">
                Ligar agora
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
