import type { ClinicConfig } from '@/lib/types';

interface SobreProps {
  config: ClinicConfig;
}

const CREDENTIALS = [
  { icon: '🏥', title: 'Estrutura Moderna', desc: 'Equipamentos de última geração para diagnóstico preciso' },
  { icon: '👨‍⚕️', title: 'Equipe Especializada', desc: 'Profissionais com formação e experiência comprovadas' },
  { icon: '💙', title: 'Atendimento Humanizado', desc: 'Cuidado integral com foco no bem-estar do paciente' },
];

export default function Sobre({ config }: SobreProps) {
  const paragraphs = config.about_text?.split('\n\n').filter(Boolean) ?? [];

  return (
    <section id="sobre" className="sobre" aria-labelledby="sobre-heading">
      <div className="container">
        <div className="sobre-grid">
          <div className="sobre-content">
            <span className="section-label">Sobre Nós</span>
            <h2 id="sobre-heading" className="section-title">
              {config.site_name}
            </h2>

            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}

            {config.mission && (
              <blockquote className="sobre-mission">
                <strong>Nossa missão: </strong>{config.mission}
              </blockquote>
            )}

            <a href="#agendamento" className="btn-primary">
              Agendar consulta
            </a>
          </div>

          <div className="sobre-credentials">
            {CREDENTIALS.map((c) => (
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
