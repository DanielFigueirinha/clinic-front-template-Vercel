import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Clínica não encontrada — MedGuide',
  robots: 'noindex',
};

export default function NotFound() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        background: '#f8fafc',
        color: '#0f172a',
        padding: '2rem',
      }}
    >
      <main style={{ textAlign: 'center', maxWidth: '420px' }}>
        {/* Logo MedGuide */}
        <div
          style={{
            fontSize: '1.25rem',
            fontWeight: 800,
            color: '#0d9488',
            marginBottom: '2rem',
            letterSpacing: '-0.02em',
            fontFamily: 'system-ui, sans-serif',
          }}
        >
          MedGuide
        </div>

        <div style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>🏥</div>

        <h1
          style={{
            fontSize: '1.5rem',
            fontWeight: 700,
            marginBottom: '0.75rem',
            lineHeight: 1.3,
            fontFamily: 'system-ui, sans-serif',
          }}
        >
          Este site não está disponível no momento
        </h1>

        <p
          style={{
            color: '#64748b',
            fontSize: '1rem',
            lineHeight: 1.65,
            marginBottom: '2rem',
            fontFamily: 'system-ui, sans-serif',
          }}
        >
          A clínica pode ainda não ter publicado seu site, ou o endereço pode
          ter mudado. Se você está tentando agendar uma consulta, entre em
          contato diretamente com a clínica.
        </p>

        <a
          href="https://medguide.com.br"
          style={{
            display: 'inline-block',
            padding: '0.875rem 2rem',
            background: '#0d9488',
            color: '#fff',
            borderRadius: '0.5rem',
            fontWeight: 600,
            fontSize: '0.9375rem',
            textDecoration: 'none',
            fontFamily: 'system-ui, sans-serif',
          }}
        >
          Ir para o MedGuide
        </a>
      </main>
    </div>
  );
}
