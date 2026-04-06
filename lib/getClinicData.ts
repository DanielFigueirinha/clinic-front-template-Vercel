import type { ClinicData } from './types';

const isDev = process.env.NEXT_PUBLIC_SITE_ENV === 'development';

export async function getClinicData(slug: string): Promise<ClinicData | null> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || '';

  // Tentar API real primeiro
  if (apiUrl) {
    try {
      const res = await fetch(`${apiUrl}/api/public/clinics/${slug}/site`, {
        next: { revalidate: 3600 },
      });
      if (res.ok) {
        return (await res.json()) as ClinicData;
      }
      if (res.status === 404) return null;
    } catch {
      // API indisponível — cair no mock em dev
      if (!isDev) return null;
    }
  }

  // Mock em desenvolvimento
  if (isDev) {
    const { MOCK_CLINICS } = await import('@/mock/clinics');
    return MOCK_CLINICS[slug] ?? MOCK_CLINICS['__preview__'] ?? null;
  }

  return null;
}
