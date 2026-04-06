import type { ClinicConfig } from '@/lib/types';

export default function Footer({ config }: { config: ClinicConfig }) {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <p className="footer-brand-name">{config.site_name}</p>
            {config.tagline && <p className="footer-brand-tagline">{config.tagline}</p>}
            <div className="footer-social">
              {config.instagram && <a href={config.instagram} target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="Instagram">IG</a>}
              {config.facebook && <a href={config.facebook} target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="Facebook">FB</a>}
              {config.linkedin && <a href={config.linkedin} target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="LinkedIn">LI</a>}
            </div>
          </div>
          <div className="footer-col">
            <h4>Navegação</h4>
            {[['#sobre','Sobre'],['#especialidades','Especialidades'],['#medicos','Médicos'],['#agendamento','Agendamento'],['#contato','Contato']].map(([href, label]) => (
              <a key={href} href={href}>{label}</a>
            ))}
          </div>
          <div className="footer-col">
            <h4>Contato</h4>
            {config.phone && <a href={`tel:${config.phone.replace(/\D/g,'')}`}>{config.phone}</a>}
            {config.email && <a href={`mailto:${config.email}`}>{config.email}</a>}
            {config.address?.split('\n').map((line, i) => <p key={i}>{line}</p>)}
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; {year} {config.site_name}. Todos os direitos reservados.</span>
          <span>{config.cnpj && `CNPJ ${config.cnpj} · `}Desenvolvido com <a href="https://medguide.com.br" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.45)' }}>MedGuide</a></span>
        </div>
      </div>
    </footer>
  );
}
