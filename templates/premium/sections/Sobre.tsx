import type { ClinicConfig } from '@/lib/types';

const CREDENTIALS = [
  { icon: '🎓', title: 'Formação de Excelência', desc: 'Médicos formados nas melhores universidades do país e exterior' },
  { icon: '🏅', title: 'Especialistas Certificados', desc: 'Certificações e títulos de especialistas pelas sociedades médicas' },
  { icon: '🔬', title: 'Pesquisa e Inovação', desc: 'Atualizados com as últimas descobertas e protocolos clínicos' },
];

export default function Sobre({ config }: { config: ClinicConfig }) {
  const paragraphs = config.about_text?.split('\n\n').filter(Boolean) ?? [];

  return (
    <section id="sobre" className="sobre" aria-labelledby="sobre-heading">
      <div className="container">
        <div className="sobre-grid">
          <div className="sobre-content">
            <span className="section-label">Sobre Nós</span>
            <h2 id="sobre-heading" className="section-title">{config.site_name}</h2>
            <div className="sobre-divider" aria-hidden="true" />
            {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            {config.mission && (
              <blockquote className="sobre-mission">"{config.mission}"</blockquote>
            )}
            <a href="#agendamento" className="btn-primary">Agendar consulta</a>
          </div>
          <div className="sobre-credentials">
            {CREDENTIALS.map(c => (
              <div key={c.title} className="credential-card">
                <span className="credential-icon" aria-hidden="true">{c.icon}</span>
                <div>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
