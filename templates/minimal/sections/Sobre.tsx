import type { ClinicConfig } from '@/lib/types';

function calcAge(y: string) {
  const n = parseInt(y, 10);
  return n ? String(new Date().getFullYear() - n) : '--';
}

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
              <blockquote className="sobre-mission">{config.mission}</blockquote>
            )}
            <a href="#agendamento" className="btn-primary">Agendar consulta</a>
          </div>
          <div className="sobre-facts">
            <div className="fact-row">
              <span className="fact-num">{calcAge(config.founded_year)}+</span>
              <div>
                <p className="fact-label">Anos de experiência</p>
                <p className="fact-desc">Referência em excelência clínica na região</p>
              </div>
            </div>
            <div className="fact-row">
              <span className="fact-num">100%</span>
              <div>
                <p className="fact-label">Foco no paciente</p>
                <p className="fact-desc">Cada atendimento é personalizado às suas necessidades</p>
              </div>
            </div>
            <div className="fact-row">
              <span className="fact-num">24h</span>
              <div>
                <p className="fact-label">Agendamento online</p>
                <p className="fact-desc">Agende quando precisar, sem complicação</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
