import type { ClinicData } from '@/lib/types';
import ClinicHead from '@/shared/ClinicHead';
import WhatsAppButton from '@/shared/WhatsAppButton';
import Header from './sections/Header';
import Hero from './sections/Hero';
import Stats from './sections/Stats';
import Convenios from './sections/Convenios';
import Sobre from './sections/Sobre';
import Especialidades from './sections/Especialidades';
import Medicos from './sections/Medicos';
import Agendamento from './sections/Agendamento';
import Galeria from './sections/Galeria';
import Contato from './sections/Contato';
import Footer from './sections/Footer';
import styles from './minimal.module.css';

interface Props {
  clinic: ClinicData;
}

export default function MinimalTemplate({ clinic }: Props) {
  const { config } = clinic;
  const canonicalUrl = `https://${config.seo_slug}.medguide.com.br`;

  const cssVars = {
    '--color-primary': config.color_primary || '#2563eb',
    '--color-secondary': config.color_secondary || '#eff6ff',
    '--color-text': config.color_text || '#18181b',
    '--color-background': config.color_background || '#ffffff',
    '--color-surface': '#f9fafb',
    '--color-border': '#e5e7eb',
    '--font-title': "'Plus Jakarta Sans', sans-serif",
    '--font-body': "'Outfit', sans-serif",
  } as React.CSSProperties;

  return (
    <>
      <ClinicHead clinic={clinic} canonicalUrl={canonicalUrl} />
      <div className={styles.root} style={cssVars}>
        <Header config={config} />
        <main>
          <Hero clinic={clinic} />
          <Stats clinic={clinic} />
          {config.convenios && config.convenios.length > 0 && (
            <Convenios convenios={config.convenios} />
          )}
          <Sobre config={config} />
          <Especialidades doctors={clinic.doctors} />
          <Medicos doctors={clinic.doctors} />
          <Agendamento config={config} />
          {config.gallery && config.gallery.length > 0 && (
            <Galeria gallery={config.gallery} siteName={config.site_name} />
          )}
          <Contato config={config} />
        </main>
        <Footer config={config} />
        <WhatsAppButton whatsapp={config.whatsapp} siteName={config.site_name} />
      </div>
    </>
  );
}
