import type { ClinicData } from './types';

function buildBaseUrl(config: ClinicData['config']): string {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? '';
  const slug = config.seo_slug;
  // Se o slug contiver um domínio customizado no futuro, usar esse
  return `https://${slug}.medguide.com.br`;
}

export function buildStructuredData(clinic: ClinicData): object[] {
  const { config, doctors } = clinic;
  const baseUrl = buildBaseUrl(config);

  const visibleDoctors = doctors.filter((d) => d.show_on_site);

  const allSpecialties = Array.from(
    new Set(visibleDoctors.flatMap((d) => d.specialties)),
  );

  const clinicSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: config.site_name,
    url: baseUrl,
    logo: config.logo_url ?? undefined,
    telephone: config.phone,
    email: config.email,
    medicalSpecialty: allSpecialties,
    address: {
      '@type': 'PostalAddress',
      streetAddress: config.address.split('\n')[0] ?? config.address,
      addressLocality: extractCity(config.address),
      addressRegion: extractState(config.address),
      addressCountry: 'BR',
    },
    description: config.description,
    foundingDate: config.founded_year,
    physician: visibleDoctors.map((d) => ({
      '@type': 'Physician',
      name: d.full_name,
      medicalSpecialty: d.specialties,
      identifier: {
        '@type': 'PropertyValue',
        name: `CRM/${d.crm_state}`,
        value: d.crm,
      },
    })),
  };

  if (config.business_hours) {
    clinicSchema.openingHours = config.business_hours
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
  }

  const physicianSchemas = visibleDoctors.map((d) => ({
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: d.full_name,
    description: d.site_bio,
    image: d.site_photo_url ?? undefined,
    medicalSpecialty: d.specialties,
    identifier: {
      '@type': 'PropertyValue',
      name: `CRM/${d.crm_state}`,
      value: d.crm,
    },
    worksFor: {
      '@type': 'MedicalClinic',
      name: config.site_name,
      url: baseUrl,
    },
  }));

  return [clinicSchema, ...physicianSchemas];
}

function extractCity(address: string): string {
  // "Av. ..., Cidade/UF" ou "Cidade/UF, CEP"
  const match = address.match(/([A-Za-zÀ-ú\s]+)\s*\/\s*[A-Z]{2}/);
  return match ? match[1].trim() : '';
}

function extractState(address: string): string {
  const match = address.match(/\/\s*([A-Z]{2})/);
  return match ? match[1] : 'BR';
}
