export default function Convenios({ convenios }: { convenios: string[] }) {
  if (!convenios?.length) return null;
  return (
    <section className="convenios" aria-label="Convênios aceitos">
      <div className="container">
        <div className="convenios-inner">
          <span className="convenios-label">Convênios</span>
          <div className="convenios-divider" aria-hidden="true" />
          <ul className="convenios-list" role="list">
            {convenios.map(name => (
              <li key={name} className="convenio-badge">{name}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
