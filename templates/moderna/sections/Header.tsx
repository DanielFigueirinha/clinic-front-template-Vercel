'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { ClinicConfig } from '@/lib/types';

interface HeaderProps {
  config: ClinicConfig;
}

export default function Header({ config }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Topbar */}
      {(config.phone || config.email) && (
        <div className="topbar">
          <div className="container topbar-inner">
            {config.phone && (
              <span className="topbar-item">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.82a19.79 19.79 0 01-3.07-8.64A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
                </svg>
                <a href={`tel:${config.phone.replace(/\D/g, '')}`} className="topbar-link">{config.phone}</a>
              </span>
            )}
            {config.email && (
              <span className="topbar-item">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <a href={`mailto:${config.email}`} className="topbar-link">{config.email}</a>
              </span>
            )}
          </div>
        </div>
      )}

      {/* Header */}
      <header className="site-header">
        <nav className="container header-nav" aria-label="Navegação principal">
          <a href="#hero" className="logo" aria-label="Início">
            {config.logo_url ? (
              <Image
                src={config.logo_url}
                alt={config.site_name}
                width={120}
                height={36}
                className="logo-img"
                unoptimized
              />
            ) : (
              config.site_name
            )}
          </a>

          <ul className="nav-links" role="list">
            {[
              ['#sobre', 'Sobre'],
              ['#especialidades', 'Especialidades'],
              ['#medicos', 'Médicos'],
              ['#agendamento', 'Agendar'],
              ['#contato', 'Contato'],
            ].map(([href, label]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>

          <a href="#agendamento" className="btn-primary nav-cta">
            Agendar Consulta
          </a>

          <button
            className="nav-hamburger"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      <nav
        className={`nav-mobile${menuOpen ? ' open' : ''}`}
        aria-label="Menu mobile"
      >
        <button
          className="nav-mobile-close"
          aria-label="Fechar menu"
          onClick={() => setMenuOpen(false)}
        >
          ✕
        </button>
        {[
          ['#sobre', 'Sobre'],
          ['#especialidades', 'Especialidades'],
          ['#medicos', 'Médicos'],
          ['#agendamento', 'Agendar'],
          ['#contato', 'Contato'],
        ].map(([href, label]) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}
        <a
          href="#agendamento"
          className="btn-primary"
          style={{ marginTop: '1rem', textAlign: 'center', justifyContent: 'center' }}
          onClick={() => setMenuOpen(false)}
        >
          Agendar Consulta
        </a>
      </nav>
    </>
  );
}
