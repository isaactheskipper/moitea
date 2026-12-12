import { useMemo, useState } from 'react';
import { LinkButton } from '../components/LinkButton';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { SmartImage } from '../components/SmartImage';

const categories = ['All', 'Academic', 'Community', 'Sport', 'Learning'] as const;
type Category = (typeof categories)[number];

const galleryImages = [
  {
    src: '/images/academic-collaboration.webp',
    alt: 'Representative students collaborating in a classroom, not Moi Tea Girls students',
    title: 'Learning in conversation',
    category: 'Academic' as Category,
    width: 1800,
    height: 1202,
    shape: 'wide',
  },
  {
    src: '/images/student-community.webp',
    alt: 'Representative students sharing a joyful moment, not Moi Tea Girls students',
    title: 'A shared moment',
    category: 'Community' as Category,
    width: 1800,
    height: 1202,
    shape: 'square',
  },
  {
    src: '/images/stem-student.webp',
    alt: 'Representative science student writing equations, not a Moi Tea Girls student or laboratory',
    title: 'Scientific focus',
    category: 'Academic' as Category,
    width: 1400,
    height: 1960,
    shape: 'portrait',
  },
  {
    src: '/images/sports-students.webp',
    alt: 'Representative students on a sports court, not Moi Tea Girls students or facilities',
    title: 'Arts & Sports',
    category: 'Sport' as Category,
    width: 1800,
    height: 1106,
    shape: 'wide',
  },
  {
    src: '/images/student-corridor.webp',
    alt: 'Representative students moving between classes, not Moi Tea Girls students',
    title: 'Between lessons',
    category: 'Learning' as Category,
    width: 1800,
    height: 1202,
    shape: 'square',
  },
  {
    src: '/images/student-friendship.webp',
    alt: 'Representative students smiling together in a classroom, not Moi Tea Girls students',
    title: 'Friendship',
    category: 'Community' as Category,
    width: 1800,
    height: 1286,
    shape: 'portrait',
  },
  {
    src: '/images/kenya-fields.webp',
    alt: 'Representative aerial photograph of green Kenyan farmland, not the Moi Tea Girls campus',
    title: 'Tea country',
    category: 'Learning' as Category,
    width: 1800,
    height: 1200,
    shape: 'wide',
  },
  {
    src: '/images/hero-student.webp',
    alt: 'Representative portrait of a confident student in a school uniform, not a Moi Tea Girls student',
    title: 'Confidence in focus',
    category: 'Community' as Category,
    width: 1071,
    height: 1794,
    shape: 'portrait',
  },
] as const;

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const visibleImages = useMemo(
    () => activeCategory === 'All' ? galleryImages : galleryImages.filter((image) => image.category === activeCategory),
    [activeCategory],
  );

  return (
    <>
      <PageHero
        context="Gallery"
        index="06"
        variant="compact"
        title={<>Learning, friendship<br /><em>in motion.</em></>}
        intro="A visual study of the academic, community and boarding themes that shape student life. Every photograph is representative and clearly identified as such."
        tone="ivory"
        action={<LinkButton href="#gallery-grid" variant="green">View the gallery</LinkButton>}
      />

      <section id="gallery-grid" className="page-section gallery-page" aria-labelledby="gallery-title">
        <div className="container">
          <Reveal className="gallery-page__header" direction="left">
            <div>
              <span className="editorial-label">Representative archive</span>
              <h2 id="gallery-title" className="page-title">The school experience,<br /><em>through a wider lens.</em></h2>
            </div>
            <p>These are licensed editorial stand-ins, not photographs of Moi Tea Girls students, staff or campus. Authentic school and event photography can be added after written reuse permission is supplied.</p>
          </Reveal>

          <Reveal className="gallery-page__filters" direction="none" amount={0.1}>
            <div role="group" aria-label="Filter gallery by category">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={activeCategory === category ? 'is-active' : ''}
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                  <span>{category === 'All' ? galleryImages.length : galleryImages.filter((image) => image.category === category).length}</span>
                </button>
              ))}
            </div>
            <p aria-live="polite">Showing {visibleImages.length} {visibleImages.length === 1 ? 'photograph' : 'photographs'}</p>
          </Reveal>

          <div className="gallery-page__grid" key={activeCategory}>
            {visibleImages.map((image, index) => (
              <Reveal key={image.src} className={`gallery-card gallery-card--${image.shape}`} delay={index * 0.035} amount={0.08}>
                <SmartImage
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 34vw"
                  fit={image.src.includes('hero-student') ? 'contain' : 'cover'}
                  responsive={!image.src.includes('hero-student')}
                />
                <div className="gallery-card__meta">
                  <span>{image.category}</span>
                  <h3>{image.title}</h3>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="gallery-page__note" amount={0.15}>
            <div>
              <span>Photography note</span>
              <p>People and places shown are not Moi Tea Girls students, staff or campus. The school’s authentic student-life and event images are excluded until written publication permission and original files are supplied.</p>
            </div>
            <LinkButton href="/contact" variant="green">Ask about school photography</LinkButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}
