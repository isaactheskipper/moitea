import { LinkButton } from '../components/LinkButton';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { SmartImage } from '../components/SmartImage';
import { SourceLink } from '../components/SourceLink';
import { sources } from '../data/school';

const galleryImages = [
  {
    src: '/images/student-community.webp',
    alt: 'Representative students sharing a joyful moment, not Moi Tea Girls students',
    title: 'Community',
    category: 'Belonging',
    shape: 'wide',
  },
  {
    src: '/images/student-corridor.webp',
    alt: 'Representative students moving between classes, not Moi Tea Girls students',
    title: 'Daily rhythm',
    category: 'Learning',
    shape: 'tall',
  },
  {
    src: '/images/student-friendship.webp',
    alt: 'Representative students smiling together in a classroom, not Moi Tea Girls students',
    title: 'Friendship',
    category: 'Belonging',
    shape: 'tall',
  },
  {
    src: '/images/sports-students.webp',
    alt: 'Representative students on a sports court, not Moi Tea Girls students or facilities',
    title: 'Arts & Sports',
    category: 'Beyond class',
    shape: 'wide',
  },
] as const;

export function StudentLifePage() {
  return (
    <>
      <PageHero
        context="Student life"
        index="03"
        variant="image"
        title={<>A community to belong to.<br /><em>A future to build.</em></>}
        intro="Boarding brings learning, friendship and responsibility into the same daily rhythm. This page presents the school’s documented student-life foundations without inventing clubs or teams."
        tone="green"
        media={{
          src: '/images/student-friendship.webp',
          alt: 'Representative students smiling together in a classroom, not Moi Tea Girls students',
          width: 1800,
          height: 1286,
        }}
        action={<LinkButton href="#life-gallery" variant="ivory">Explore the gallery</LinkButton>}
      />

      <section className="page-section life-intro" aria-labelledby="life-intro-title">
        <div className="container life-intro__grid">
          <Reveal className="life-intro__copy" direction="left">
            <span className="editorial-label">School culture</span>
            <h2 id="life-intro-title" className="page-title">Boarding is not simply<br /><em>where school happens.</em></h2>
            <p className="lead">It is the environment in which confidence, independence and care become daily practice.</p>
            <p>Moi Tea Girls is publicly listed as a girls-only boarding school in Belgut. In July 2026, KTGA reported a modern 192-place dormitory commissioned for students—part of the school’s continuing boarding infrastructure.</p>
            <SourceLink href={sources.dormitory}>Read KTGA’s dormitory announcement</SourceLink>
          </Reveal>
          <Reveal className="life-intro__visual" direction="right" amount={0.12}>
            <SmartImage
              src="/images/student-community.webp"
              alt="Representative students sharing a joyful moment, not Moi Tea Girls students"
              width={1800}
              height={1202}
              sizes="(max-width: 800px) 100vw, 52vw"
            />
            <div className="life-intro__stamp" aria-hidden="true">
              <strong>192</strong>
              <span>reported dormitory places</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="page-section life-pillars" aria-labelledby="life-pillars-title">
        <div className="container">
          <Reveal className="life-pillars__header" direction="left">
            <span className="editorial-label">Student development</span>
            <h2 id="life-pillars-title" className="page-title">The dimensions of<br /><em>student life.</em></h2>
          </Reveal>
          <div className="life-pillars__grid">
            <Reveal className="life-pillar life-pillar--feature" direction="right" amount={0.12}>
              <SmartImage
                src="/images/stem-student.webp"
                alt="Representative science student writing equations, not a Moi Tea Girls student or laboratory"
                width={1400}
                height={1960}
                sizes="(max-width: 800px) 100vw, 30vw"
              />
              <div>
                <span>01</span>
                <h3>Curiosity in action</h3>
                <p>STEM, Social Sciences and Arts & Sports create different ways to investigate, explain and contribute.</p>
              </div>
            </Reveal>
            <Reveal className="life-pillar" direction="left" delay={0.06}>
              <span>02</span>
              <h3>Responsibility</h3>
              <p>Community Service Learning is part of the directory-reported compulsory core, connecting study with service.</p>
            </Reveal>
            <Reveal className="life-pillar" direction="left" delay={0.1}>
              <span>03</span>
              <h3>Creative and physical expression</h3>
              <p>Arts & Sports has a defined place in CBE. Current teams, clubs and seasonal activities should be confirmed with the school.</p>
            </Reveal>
            <Reveal className="life-pillar life-pillar--action" direction="right" delay={0.12}>
              <span>04</span>
              <h3>Ask about current activities</h3>
              <p>No verified public register of clubs or teams was available when this page was prepared.</p>
              <LinkButton href="mailto:moiteag@gmail.com?subject=Current%20clubs%2C%20sports%20and%20student%20activities" variant="orange">
                Request the activity register
              </LinkButton>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="life-gallery" className="page-section life-gallery" aria-labelledby="life-gallery-title">
        <div className="container">
          <Reveal className="life-gallery__header" direction="left">
            <span className="editorial-label">A day in the life</span>
            <h2 id="life-gallery-title" className="page-title">Learning, friendship<br /><em>and the spaces between.</em></h2>
            <p>Representative photography. These people and places are not Moi Tea Girls students or campus.</p>
          </Reveal>
          <div className="life-gallery__grid">
            {galleryImages.map((image, index) => (
              <Reveal key={image.src} className={`life-gallery__item life-gallery__item--${image.shape}`} delay={index * 0.05} amount={0.1}>
                <SmartImage
                  src={image.src}
                  alt={image.alt}
                  width={image.shape === 'wide' ? 1800 : 1400}
                  height={image.shape === 'wide' ? 1202 : 1500}
                  sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 36vw"
                />
                <div className="life-gallery__meta">
                  <span>{image.category}</span>
                  <h3>{image.title}</h3>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="life-gallery__action" amount={0.15}>
            <LinkButton href="/gallery" variant="green">View the full gallery</LinkButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}
