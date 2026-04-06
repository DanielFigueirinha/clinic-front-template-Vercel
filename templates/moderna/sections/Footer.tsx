import type { ClinicConfig } from '@/lib/types';

interface FooterProps {
  config: ClinicConfig;
}

export default function Footer({ config }: FooterProps) {
  const year = new Date().getFullYear();

  const navLinks = [
    { href: '#sobre', label: 'Sobre' },
    { href: '#especialidades', label: 'Especialidades' },
    { href: '#medicos', label: 'Médicos' },
    { href: '#agendamento', label: 'Agendamento' },
    { href: '#contato', label: 'Contato' },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <p className="footer-brand-name">{config.site_name}</p>
            {config.tagline && (
              <p className="footer-brand-tagline">{config.tagline}</p>
            )}
            <div className="footer-social">
              {config.instagram && (
                <a
                  href={config.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  aria-label="Instagram"
                >
                  IG
                </a>
              )}
              {config.facebook && (
                <a
                  href={config.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  aria-label="Facebook"
                >
                  FB
                </a>
              )}
              {config.linkedin && (
                <a
                  href={config.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  aria-label="LinkedIn"
                >
                  LI
                </a>
              )}
            </div>
          </div>

          {/* Links */}
          <div className="footer-col">
            <h4>Links</h4>
            {navLinks.map((l) => (
              <a key={l.href} href={l.href}>{l.label}</a>
            ))}
          </div>

          {/* Contato */}
          <div className="footer-col">
            <h4>Contato</h4>
            {config.phone && (
              <a href={`tel:${config.phone.replace(/\D/g, '')}`}>{config.phone}</a>
            )}
            {config.email && (
              <a href={`mailto:${config.email}`}>{config.email}</a>
            )}
            {config.address && config.address.split('\n').map((line, i) => (
              <p key={i}>{line}</p>
            ))}
            {config.business_hours && config.business_hours.split('\n').map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {year} {config.site_name}. Todos os direitos reservados.
          </span>
          <span>
            {config.cnpj && `CNPJ ${config.cnpj} · `}
            Desenvolvido com <a href="https://medguide.com.br" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.6)' }}>MedGuide</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
