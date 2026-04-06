const RESERVED_SUBDOMAINS = new Set([
  'www', 'sistema', 'portal', 'template', 'admin', 'api', 'app', 'mail',
]);

/**
 * Detecta o slug da clínica a partir do hostname.
 *
 * Ordem de prioridade:
 * 1. Query param ?clinic=slug (modo desenvolvimento)
 * 2. Subdomínio *.medguide.com.br (produção padrão)
 * 3. Domain lookup via API para domínios customizados
 * 4. null se nenhum slug identificado
 */
export async function detectClinic(
  hostname: string,
  searchParams?: URLSearchParams,
): Promise<string | null> {
  // 1. Query param (dev/preview)
  const paramSlug = searchParams?.get('clinic');
  if (paramSlug) return paramSlug;

  // 2. Subdomínio *.medguide.com.br
  const parts = hostname.split('.');
  if (parts.length >= 3 && parts.slice(-2).join('.') === 'medguide.com.br') {
    const sub = parts[0];
    if (!RESERVED_SUBDOMAINS.has(sub)) return sub;
    return null;
  }

  // 3. Domain lookup para domínios customizados
  if (hostname !== 'localhost' && !hostname.includes('medguide.com.br')) {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || '';
    try {
      const res = await fetch(
        `${apiUrl}/api/public/domain-lookup?host=${encodeURIComponent(hostname)}`,
        { next: { revalidate: 3600 } },
      );
      if (res.ok) {
        const data = (await res.json()) as { slug?: string };
        if (data.slug) return data.slug;
      }
    } catch {
      // domínio não registrado ou API indisponível
    }
  }

  return null;
}
