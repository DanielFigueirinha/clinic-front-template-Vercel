import type { ClinicData } from '@/lib/types';
import ClinicHead from '@/shared/ClinicHead';
import WhatsAppButton from '@/shared/WhatsAppButton';
import Header from './sections/Header';
import Hero from './sections/Hero';
import Stats from './sections/Stats';
import Sobre from './sections/Sobre';
import Especialidades from './sections/Especialidades';
import Medicos from './sections/Medicos';
import Agendamento from './sections/Agendamento';
import Galeria from './sections/Galeria';
import Contato from './sections/Contato';
import Footer from './sections/Footer';
import styles from './saude.module.css';

interface Props {
  clinic: ClinicData;
}

export default function SaudeTemplate({ clinic }: Props) {
  const { config } = clinic;
  const canonicalUrl = `https://${config.seo_slug}.medguide.com.br`;

  const cssVars = {
    '--color-primary': config.color_primary || '#059669',
    '--color-secondary': config.color_secondary || '#ecfdf5',
    '--color-text': config.color_text || '#064e3b',
    '--color-background': config.color_background || '#ffffff',
    '--font-title': "'Nunito', sans-serif",
    '--font-body': "'Inter', sans-serif",
  } as React.CSSProperties;

  return (
    <>
      <ClinicHead clinic={clinic} canonicalUrl={canonicalUrl} />
      <div className={styles.root} style={cssVars}>
        <Header config={config} />
        <main>
          <Hero clinic={clinic} />
          <Stats clinic={clinic} />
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
