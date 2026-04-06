import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { detectClinic } from '@/lib/detectClinic';
import { getClinicData } from '@/lib/getClinicData';
import ModernaTemplate from '@/templates/moderna';
import PremiumTemplate from '@/templates/premium';
import SaudeTemplate from '@/templates/saude';
import MinimalTemplate from '@/templates/minimal';

export const revalidate = 3600;

export default async function ClinicPage({
  searchParams,
}: {
  searchParams: Record<string, string | string[]>;
}) {
  const headersList = headers();
  const hostname = headersList.get('host') ?? 'localhost';

  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(searchParams)) {
    if (typeof value === 'string') params.set(key, value);
  }

  const slug = await detectClinic(hostname, params);
  if (!slug) notFound();

  const clinic = await getClinicData(slug);
  if (!clinic) notFound();

  const template = clinic.config.active_template ?? 'moderna';

  switch (template) {
    case 'premium':
      return <PremiumTemplate clinic={clinic} />;
    case 'saude':
      return <SaudeTemplate clinic={clinic} />;
    case 'minimal':
      return <MinimalTemplate clinic={clinic} />;
    default:
      return <ModernaTemplate clinic={clinic} />;
  }
}
