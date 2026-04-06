import type { ClinicConfig } from '@/lib/types';

const VALID_MAPS = 'https://www.google.com/maps/embed';

export default function Contato({ config }: { config: ClinicConfig }) {
  const hasMaps = config.maps_embed?.startsWith(VALID_MAPS);
  return (
    <section id="contato" className="contato" aria-labelledby="contato-heading">
      <div className="container">
        <div className="contato-grid">
          <div className="contato-info">
            <span className="section-label">Venha nos visitar</span>
            <h2 id="contato-heading" className="section-title">Como Chegar</h2>
            {config.address && (
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '0.375rem' }}>Endereço</h3>
                {config.address.split('\n').map((line, i) => <p key={i} style={{ color: '#4b5563', fontSize: '0.9375rem' }}>{line}</p>)}
              </div>
            )}
            {config.business_hours && (
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '0.375rem' }}>Horários</h3>
                {config.business_hours.split('\n').map((line, i) => <p key={i} style={{ color: '#4b5563', fontSize: '0.9375rem' }}>{line}</p>)}
              </div>
            )}
            {config.phone && (
              <div>
                <h3 style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '0.375rem' }}>Telefone</h3>
                <a href={`tel:${config.phone.replace(/\D/g,'')}`} style={{ color: 'var(--color-primary)', fontWeight: 700 }}>{config.phone}</a>
              </div>
            )}
          </div>
          <div className="maps-wrapper">
            {hasMaps ? (
              <iframe src={config.maps_embed!} title={`Localização — ${config.site_name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" style={{ width: '100%', height: '100%', border: 0 }} />
            ) : (
              <div className="maps-placeholder">
                <span style={{ fontSize: '2.5rem' }}>🌿</span>
                <p><strong>{config.site_name}</strong></p>
                {config.address && <p style={{ marginTop: '0.5rem' }}>{config.address}</p>}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
