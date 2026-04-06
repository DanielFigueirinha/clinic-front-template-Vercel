import type { ClinicData } from '@/lib/types';
import ClinicHead from '@/shared/ClinicHead';
import WhatsAppButton from '@/shared/WhatsAppButton';
import Hero from './sections/Hero';
import Stats from './sections/Stats';
import Sobre from './sections/Sobre';
import Especialidades from './sections/Especialidades';
import Medicos from './sections/Medicos';
import Agendamento from './sections/Agendamento';
import Galeria from './sections/Galeria';
import Contato from './sections/Contato';
import Header from './sections/Header';
import Footer from './sections/Footer';
import styles from './moderna.module.css';

interface Props {
  clinic: ClinicData;
}

export default function ModernaTemplate({ clinic }: Props) {
  const { config } = clinic;
  const canonicalUrl = `https://${config.seo_slug}.medguide.com.br`;

  const cssVars = {
    '--color-primary': config.color_primary || '#0d9488',
    '--color-secondary': config.color_secondary || '#f0fdfa',
    '--color-text': config.color_text || '#0f172a',
    '--color-background': config.color_background || '#ffffff',
    '--font-title': "'Raleway', sans-serif",
    '--font-body': "'Open Sans', sans-serif",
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
