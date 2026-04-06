import Image from 'next/image';
import type { ClinicData } from '@/lib/types';

interface HeroProps {
  clinic: ClinicData;
}

function calcAge(foundedYear: string): string {
  const year = parseInt(foundedYear, 10);
  if (!year) return '--';
  return String(new Date().getFullYear() - year);
}

export default function Hero({ clinic }: HeroProps) {
  const { config } = clinic;

  return (
    <section id="hero" className="hero" aria-labelledby="hero-heading">
      <div className="container hero-inner">
        {/* Conteúdo texto */}
        <div className="hero-content">
          <div className="hero-badge" aria-hidden="true">
            <span className="hero-badge-dot" />
            Agendamento online disponível
          </div>

          {config.tagline && (
            <p className="hero-tagline">{config.tagline}</p>
          )}

          <h1 id="hero-heading" className="hero-title">
            {config.hero_title}
          </h1>

          <p className="hero-subtitle">{config.hero_subtitle}</p>

          <div className="hero-actions">
            <a href="#agendamento" className="btn-primary btn-lg">
              {config.hero_cta || 'Agendar Consulta'}
            </a>
            {config.phone && (
              <a
                href={`tel:${config.phone.replace(/\D/g, '')}`}
                className="btn-outline btn-lg"
                aria-label="Ligar agora"
              >
                Ligar agora
              </a>
            )}
          </div>

          <div className="hero-trust" aria-label="Diferenciais">
            <span className="hero-trust-item">Sem taxa de cadastro</span>
            <span className="hero-trust-item">Agendamento online</span>
            <span className="hero-trust-item">Atendimento humanizado</span>
          </div>
        </div>

        {/* Visual */}
        <div className="hero-visual">
          <div className="hero-img-wrapper">
            {config.hero_image_url ? (
              <Image
                src={config.hero_image_url}
                alt={`Equipe da ${config.site_name}`}
                fill
                className="hero-img"
                priority
                unoptimized
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            ) : (
              <img
                src="/images/placeholder-hero.svg"
                alt="Clínica"
                className="hero-img"
              />
            )}
          </div>

          {/* Cards flutuantes */}
          {config.business_hours && (
            <div className="hero-float-card hero-float-card--hours" aria-hidden="true">
              <span className="hero-float-icon">🕐</span>
              <div>
                <small>Horário de Atendimento</small>
                <p>{config.business_hours.split('\n')[0]}</p>
              </div>
            </div>
          )}

          <div className="hero-float-card hero-float-card--patients" aria-hidden="true">
            <span className="hero-float-icon">✓</span>
            <div>
              <small>Anos de experiência</small>
              <p><strong>{calcAge(config.founded_year)}+</strong> anos</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
