import type { ClinicConfig } from '@/lib/types';

const VALUES = [
  { icon: '💚', title: 'Cuidado Integral', desc: 'Olhamos para o paciente como um todo' },
  { icon: '🤝', title: 'Escuta Ativa', desc: 'Cada consulta com tempo e atenção real' },
  { icon: '🔬', title: 'Base Científica', desc: 'Tratamentos baseados em evidências' },
  { icon: '🌱', title: 'Prevenção', desc: 'Saúde é muito mais que ausência de doença' },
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
            {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            {config.mission && (
              <div className="sobre-mission">
                <strong>Nossa missão:</strong> {config.mission}
              </div>
            )}
            <a href="#agendamento" className="btn-primary">Agendar consulta</a>
          </div>
          <div className="sobre-values">
            {VALUES.map(v => (
              <div key={v.title} className="value-card">
                <span className="value-icon" aria-hidden="true">{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
