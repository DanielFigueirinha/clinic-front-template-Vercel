import Script from 'next/script';
import type { ClinicData } from '@/lib/types';
import { buildStructuredData } from '@/lib/structuredData';

interface ClinicHeadProps {
  clinic: ClinicData;
  canonicalUrl: string;
}

export default function ClinicHead({ clinic, canonicalUrl }: ClinicHeadProps) {
  const { config } = clinic;
  const structuredData = buildStructuredData(clinic);

  const title = config.seo_title || config.site_name;
  const description = config.seo_description || config.description;
  const ogImage = config.og_image_url || config.logo_url || config.banner_url;

  return (
    <>
      {/* Canonical */}
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={config.og_title || title} />
      <meta property="og:description" content={config.og_description || description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:locale" content="pt_BR" />
      {ogImage && <meta property="og:image" content={ogImage} />}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={config.og_title || title} />
      <meta name="twitter:description" content={config.og_description || description} />
      {ogImage && <meta name="twitter:image" content={ogImage} />}

      {/* Favicon */}
      {config.favicon_url && <link rel="icon" href={config.favicon_url} />}

      {/* JSON-LD Structured Data */}
      {structuredData.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD schema controlado internamente
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* Custom head (injetado pela clínica) */}
      {config.custom_head && (
        <Script id="custom-head" strategy="afterInteractive">
          {config.custom_head}
        </Script>
      )}

      {/* Google Analytics */}
      {config.google_analytics && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${config.google_analytics}`}
            strategy="afterInteractive"
          />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${config.google_analytics}');`}
          </Script>
        </>
      )}

      {/* Google Tag Manager */}
      {config.google_tag_manager && (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${config.google_tag_manager}');`}
        </Script>
      )}

      {/* Meta Pixel */}
      {config.meta_pixel && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${config.meta_pixel}');fbq('track','PageView');`}
        </Script>
      )}

      {/* CSS customizado da clínica */}
      {config.custom_css && (
        <style>{config.custom_css}</style>
      )}
    </>
  );
}
