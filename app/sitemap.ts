import { headers } from 'next/headers';
import type { MetadataRoute } from 'next';
import { detectClinic } from '@/lib/detectClinic';
import { getClinicData } from '@/lib/getClinicData';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const headersList = headers();
  const hostname = headersList.get('host') ?? 'localhost';

  const slug = await detectClinic(hostname);
  if (!slug) return [];

  const clinic = await getClinicData(slug);
  if (!clinic || !clinic.config.robots_index) return [];

  const baseUrl = `https://${hostname}`;
  const now = new Date();

  const urls: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/#sobre`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/#especialidades`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/#medicos`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/#agendamento`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/#contato`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
  ];

  return urls;
}
