const ITEMS = [
  { icon: '🏆', title: 'Excelência Reconhecida', desc: 'Profissionais com formação nas melhores instituições e atualizados com as últimas evidências clínicas.' },
  { icon: '🔬', title: 'Tecnologia de Ponta', desc: 'Equipamentos modernos que garantem diagnósticos precisos e tratamentos eficazes.' },
  { icon: '🤝', title: 'Cuidado Personalizado', desc: 'Cada paciente recebe atenção individualizada, com tempo adequado para ouvir e entender suas necessidades.' },
];

export default function PorQue() {
  return (
    <section className="porque" aria-labelledby="porque-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Por que nos escolher</span>
          <h2 id="porque-heading" className="section-title">O Padrão de Excelência</h2>
        </div>
        <div className="porque-grid">
          {ITEMS.map((item) => (
            <div key={item.title} className="porque-item">
              <span className="porque-icon" aria-hidden="true">{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
