import type { ClinicConfig } from '@/lib/types';

interface ContatoProps {
  config: ClinicConfig;
}

const VALID_MAPS_PREFIX = 'https://www.google.com/maps/embed';

export default function Contato({ config }: ContatoProps) {
  const hasMaps = config.maps_embed?.startsWith(VALID_MAPS_PREFIX);

  return (
    <section id="contato" className="contato" aria-labelledby="contato-heading">
      <div className="container">
        <div className="contato-grid">
          <div className="contato-info">
            <span className="section-label">Localização</span>
            <h2 id="contato-heading" className="section-title">Como Nos Encontrar</h2>

            {config.address && (
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '0.9375rem', fontWeight: 600, marginBottom: '0.375rem' }}>Endereço</h3>
                {config.address.split('\n').map((line, i) => (
                  <p key={i} style={{ color: '#4b5563', fontSize: '0.9375rem' }}>{line}</p>
                ))}
              </div>
            )}

            {config.business_hours && (
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '0.9375rem', fontWeight: 600, marginBottom: '0.375rem' }}>Horários</h3>
                {config.business_hours.split('\n').map((line, i) => (
                  <p key={i} style={{ color: '#4b5563', fontSize: '0.9375rem' }}>{line}</p>
                ))}
              </div>
            )}

            {config.phone && (
              <div style={{ marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '0.9375rem', fontWeight: 600, marginBottom: '0.375rem' }}>Telefone</h3>
                <a
                  href={`tel:${config.phone.replace(/\D/g, '')}`}
                  style={{ color: 'var(--color-primary)', fontWeight: 600 }}
                >
                  {config.phone}
                </a>
              </div>
            )}

            {/* Redes sociais */}
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
              {config.instagram && (
                <a
                  href={config.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  style={{ color: 'var(--color-primary)' }}
                >
                  Instagram
                </a>
              )}
              {config.facebook && (
                <a
                  href={config.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  style={{ color: 'var(--color-primary)' }}
                >
                  Facebook
                </a>
              )}
            </div>
          </div>

          <div className="maps-wrapper">
            {hasMaps ? (
              <iframe
                src={config.maps_embed!}
                title={`Localização da ${config.site_name}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ width: '100%', height: '100%', border: 0 }}
              />
            ) : (
              <div className="maps-placeholder">
                <span style={{ fontSize: '2rem' }}>📍</span>
                <p><strong>{config.site_name}</strong></p>
                {config.address && (
                  <p style={{ marginTop: '0.5rem' }}>{config.address}</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
