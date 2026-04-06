import Image from 'next/image';
import type { GalleryItem } from '@/lib/types';

interface GaleriaProps {
  gallery: GalleryItem[];
  siteName: string;
}

export default function Galeria({ gallery, siteName }: GaleriaProps) {
  if (!gallery || gallery.length === 0) return null;

  return (
    <section id="galeria" className="galeria" aria-labelledby="galeria-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Nossa Estrutura</span>
          <h2 id="galeria-heading" className="section-title">Conheça Nossa Clínica</h2>
        </div>

        <div className="galeria-grid">
          {gallery.map((item, i) => (
            <div key={i} className="galeria-item">
              <Image
                src={item.url}
                alt={item.alt || `${siteName} — imagem ${i + 1}`}
                fill
                className="galeria-img"
                unoptimized
                sizes="(max-width: 640px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
