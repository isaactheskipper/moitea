import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { SmartImage } from './SmartImage';
import '../styles/pages.css';

interface HeroMedia {
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface PageHeroProps {
  context: string;
  title: ReactNode;
  intro: string;
  tone?: 'ivory' | 'orange' | 'green' | 'charcoal';
  variant?: 'split' | 'poster' | 'image' | 'compact';
  index?: string;
  action?: ReactNode;
  media?: HeroMedia;
}

export function PageHero({
  context,
  title,
  intro,
  tone = 'ivory',
  variant = 'split',
  index,
  action,
  media,
}: PageHeroProps) {
  const isImage = variant === 'image';

  return (
    <section
      className={`page-hero page-hero--${tone} page-hero--${variant}`}
      aria-labelledby="page-title"
    >
      <div className="page-hero__shape page-hero__shape--one" aria-hidden="true" />

      <div className="container page-hero__inner">
        <div className="page-hero__masthead">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>{context}</span>
          </nav>
          <span className="page-hero__folio">
            {index && <><b>{index}</b> <i aria-hidden="true">·</i> </>}
            Moi Tea Girls <i aria-hidden="true">·</i> Kericho
          </span>
        </div>

        <div className="page-hero__grid">
          <div className="page-hero__title-wrap">
            <span className="page-hero__context">{context}</span>
            <h1 id="page-title" className="page-hero__title">{title}</h1>
            {isImage && (
              <div className="page-hero__body">
                <p>{intro}</p>
                {action}
              </div>
            )}
          </div>

          <div className="page-hero__intro">
            {media && (
              <SmartImage
                src={media.src}
                alt={media.alt}
                width={media.width}
                height={media.height}
                sizes="(max-width: 780px) 100vw, 34vw"
                className="page-hero__media"
              />
            )}
            {!isImage && <p>{intro}</p>}
            {!isImage && action}
          </div>
        </div>
      </div>
    </section>
  );
}
