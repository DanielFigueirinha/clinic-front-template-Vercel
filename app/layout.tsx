import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { detectClinic } from '@/lib/detectClinic';
import { getClinicData } from '@/lib/getClinicData';
import '@/styles/globals.css';

export async function generateMetadata(): Promise<Metadata> {
  const headersList = headers();
  const hostname = headersList.get('host') ?? 'localhost';

  const slug = await detectClinic(hostname);
  if (!slug) {
    return { title: 'Clínica não encontrada', robots: 'noindex' };
  }

  const clinic = await getClinicData(slug);
  if (!clinic) {
    return { title: 'Clínica não encontrada', robots: 'noindex' };
  }

  const { config } = clinic;
  const canonicalUrl = `https://${hostname}`;
  const ogImage = config.og_image_url || config.logo_url || config.banner_url;

  return {
    title: config.seo_title || config.site_name,
    description: config.seo_description || config.description,
    keywords: config.seo_keywords || undefined,
    robots: config.robots_index
      ? { index: true, follow: true }
      : { index: false, follow: false },
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      title: config.og_title || config.seo_title || config.site_name,
      description: config.og_description || config.seo_description || config.description,
      locale: 'pt_BR',
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: config.og_title || config.seo_title || config.site_name,
      description: config.og_description || config.seo_description || config.description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
