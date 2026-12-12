import { ImageOff } from 'lucide-react';
import { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  sizes?: string;
  eager?: boolean;
  fit?: 'cover' | 'contain';
  responsive?: boolean;
}

export function SmartImage({
  src,
  alt,
  width,
  height,
  className = '',
  sizes = '100vw',
  eager = false,
  fit = 'cover',
  responsive = true,
}: SmartImageProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  // Resolve image paths against the Vite base URL so they work both locally
  // and when deployed to a subpath (e.g. GitHub Pages at /moitea/).
  const base = import.meta.env.BASE_URL;
  const resolvePath = (path: string): string =>
    path.startsWith('/') && base && base !== '/' ? base.slice(0, -1) + path : path;
  const resolvedSrc = resolvePath(src);
  const smallSrc = resolvePath(src.replace(/\.webp$/, '-900.webp'));
  const srcSet = responsive ? `${smallSrc} 900w, ${resolvedSrc} ${width}w` : undefined;

  return (
    <span
      className={`smart-image smart-image--${fit} ${status === 'loaded' ? 'is-loaded' : ''} ${status === 'error' ? 'is-error' : ''} ${className}`}
      style={{ aspectRatio: `${width} / ${height}` }}
      aria-busy={status === 'loading'}
    >
      <img
        className="smart-image__img"
        src={resolvedSrc}
        srcSet={srcSet}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
        decoding="async"
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
      />
      {status === 'error' && (
        <span className="smart-image__error" role="img" aria-label={`Photograph unavailable: ${alt}`}>
          <ImageOff aria-hidden="true" />
          <span>Photograph unavailable</span>
        </span>
      )}
    </span>
  );
}
