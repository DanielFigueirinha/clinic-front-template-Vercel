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
      <header className="site-header">
        <nav className="container header-nav" aria-label="Navegação principal">
          <a href="#hero" className="logo" aria-label="Início">
            {config.logo_url ? (
              <Image src={config.logo_url} alt={config.site_name} width={140} height={40} className="logo-img" unoptimized />
            ) : config.site_name}
          </a>

          <ul className="nav-links" role="list">
            {[['#sobre','Sobre'],['#especialidades','Especialidades'],['#medicos','Médicos'],['#agendamento','Consulta'],['#contato','Contato']].map(([href, label]) => (
              <li key={href}><a href={href}>{label}</a></li>
            ))}
          </ul>

          <a href="#agendamento" className="btn-primary nav-cta">Agendar Consulta</a>

          <button className="nav-hamburger" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
        </nav>
      </header>

      <nav className={`nav-mobile${menuOpen ? ' open' : ''}`} aria-label="Menu mobile">
        <button className="nav-mobile-close" aria-label="Fechar menu" onClick={() => setMenuOpen(false)}>✕</button>
        {[['#sobre','Sobre'],['#especialidades','Especialidades'],['#medicos','Médicos'],['#agendamento','Consulta'],['#contato','Contato']].map(([href, label]) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
        <a href="#agendamento" className="btn-primary" style={{ marginTop: '1rem', textAlign: 'center', justifyContent: 'center' }} onClick={() => setMenuOpen(false)}>
          Agendar Consulta
        </a>
      </nav>
    </>
  );
}
