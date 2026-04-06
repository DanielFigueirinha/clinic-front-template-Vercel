import { headers } from 'next/headers';
import type { MetadataRoute } from 'next';
import { detectClinic } from '@/lib/detectClinic';
import { getClinicData } from '@/lib/getClinicData';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const headersList = headers();
  const hostname = headersList.get('host') ?? 'localhost';

  const slug = await detectClinic(hostname);
  if (!slug) {
    return { rules: { userAgent: '*', disallow: '/' } };
  }

  const clinic = await getClinicData(slug);
  if (!clinic || !clinic.config.robots_index) {
    return { rules: { userAgent: '*', disallow: '/' } };
  }

  // Se a clínica tem domínio próprio mas está sendo acessada via subdomínio MedGuide,
  // bloquear indexação para evitar conteúdo duplicado
  const isOwnDomain = !hostname.includes('medguide.com.br');
  const hasCustomDomain = false; // TODO: checar config.custom_domain quando campo existir

  if (!isOwnDomain && hasCustomDomain) {
    return { rules: { userAgent: '*', disallow: '/' } };
  }

  const baseUrl = `https://${hostname}`;

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/gallery/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
