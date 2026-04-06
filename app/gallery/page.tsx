import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Templates — MedGuide (Interno)',
  robots: 'noindex',
};

const TEMPLATES = [
  {
    id: 'template-01',
    slug: 'moderna',
    name: 'Clínica Moderna',
    desc: 'Layout clean com hero lateral. Raleway + Open Sans. Ideal para clínicas gerais.',
    demo: 'clinica-dr-carlos-presidente-prudente',
  },
  {
    id: 'template-02',
    slug: 'premium',
    name: 'Especialista Premium',
    desc: 'Layout elegante com hero full-screen. Playfair Display + Nunito. Ideal para especialistas de alto padrão.',
    demo: 'clinica-dr-carlos-presidente-prudente',
  },
  {
    id: 'template-03',
    slug: 'saude',
    name: 'Saúde & Bem-estar',
    desc: 'Tons verdes suaves, acolhedor e humanizado. Nunito + Inter. Médicos em cards circulares.',
    demo: 'clinica-dr-carlos-presidente-prudente',
  },
  {
    id: 'template-04',
    slug: 'minimal',
    name: 'Minimal Trust',
    desc: 'Ultra-minimalismo centrado em confiança. Plus Jakarta Sans + Outfit. Trust cards flutuantes e convênios.',
    demo: 'instituto-cardio-mendes',
  },
];

export default function GalleryPage() {
  return (
    <main
      style={{
        fontFamily: 'system-ui, sans-serif',
        background: '#f8fafc',
        color: '#0f172a',
        padding: '2rem',
        minHeight: '100vh',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '2px solid #0d9488' }}>
          <h1 style={{ fontSize: '1.25rem', color: '#233B56', margin: 0 }}>MedGuide — Templates de Site</h1>
          <p style={{ fontSize: '0.875rem', color: '#64748b', marginTop: '0.25rem', marginBottom: 0 }}>
            Uso interno. Visualização e homologação de templates antes da disponibilização para clientes.
          </p>
        </div>

        {/* Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {TEMPLATES.map((t) => (
            <div
              key={t.id}
              style={{
                background: '#fff',
                border: '1px solid #e2e8f0',
                borderRadius: '0.75rem',
                padding: '1.25rem',
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  padding: '0.125rem 0.5rem',
                  background: '#f0fdfa',
                  color: '#0d9488',
                  borderRadius: '9999px',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  marginBottom: '0.75rem',
                }}
              >
                {t.id} · {t.slug}
              </span>
              <h2 style={{ fontSize: '1rem', color: '#233B56', margin: '0 0 0.25rem' }}>{t.name}</h2>
              <p style={{ fontSize: '0.8125rem', color: '#64748b', marginBottom: '1rem' }}>{t.desc}</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <a
                  href={`/?clinic=${t.demo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-block',
                    padding: '0.375rem 0.875rem',
                    borderRadius: '0.5rem',
                    fontSize: '0.8125rem',
                    fontWeight: 500,
                    textDecoration: 'none',
                    background: '#0d9488',
                    color: '#fff',
                  }}
                >
                  Ver demo
                </a>
                <a
                  href="/?clinic=__preview__"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-block',
                    padding: '0.375rem 0.875rem',
                    borderRadius: '0.5rem',
                    fontSize: '0.8125rem',
                    fontWeight: 500,
                    textDecoration: 'none',
                    border: '1px solid #e2e8f0',
                    color: '#374151',
                  }}
                >
                  Abrir vazio
                </a>
              </div>
            </div>
          ))}
        </div>

        <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '2rem' }}>
          template.medguide.com.br — acesso restrito à equipe MedGuide
        </p>
      </div>
    </main>
  );
}
