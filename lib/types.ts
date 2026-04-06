export interface GalleryItem {
  url: string;
  alt: string;
}

export interface Doctor {
  professional_id: number;
  full_name: string;
  crm: string;
  crm_state: string;
  specialties: string[];
  site_bio: string;
  site_photo_url: string | null;
  display_order: number;
  show_on_site: boolean;
}

export interface ClinicConfig {
  site_name: string;
  tagline: string;
  description: string;
  hero_title: string;
  hero_subtitle: string;
  hero_cta: string;
  hero_image_url: string | null;
  about_text: string;
  founded_year: string;
  mission: string;
  business_hours: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  maps_embed: string | null;
  instagram: string;
  facebook: string;
  linkedin: string;
  youtube: string;
  logo_url: string | null;
  favicon_url: string | null;
  banner_url: string | null;
  banner_alt: string;
  gallery: GalleryItem[];
  color_primary: string;
  color_secondary: string;
  color_text: string;
  color_background: string;
  seo_title: string;
  seo_description: string;
  seo_keywords: string;
  seo_slug: string;
  og_title: string;
  og_description: string;
  og_image_url: string | null;
  robots_index: boolean;
  robots_follow?: boolean;
  google_analytics: string;
  google_tag_manager: string;
  meta_pixel: string;
  hotjar?: string;
  google_ads?: string;
  tiktok_pixel?: string;
  custom_css: string;
  custom_js: string;
  custom_head: string;
  cnpj: string;
  active_template: TemplateSlug;
  // Convênios (template minimal)
  convenios?: string[];
  // Stats override
  stat_pacientes?: string;
  stat_consultas?: string;
}

export type TemplateSlug = 'moderna' | 'premium' | 'saude' | 'minimal';

export interface ClinicData {
  config: ClinicConfig;
  doctors: Doctor[];
}
