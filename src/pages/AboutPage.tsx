import { ArrowUpRight } from 'lucide-react';
import { LinkButton } from '../components/LinkButton';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { SmartImage } from '../components/SmartImage';
import { SourceLink } from '../components/SourceLink';
import { sources } from '../data/school';

const values = [
  {
    title: 'Heritage with purpose',
    text: 'The school’s story begins in 1996 with the Kenya Tea Growers Association and continues through documented investment in girls’ education.',
  },
  {
    title: 'Public responsibility',
    text: 'As a public school, its role is tied to access, community service learning and the careful preparation of young women for life beyond Senior School.',
  },
  {
    title: 'Academic ambition',
    text: 'The CBE framework and the school’s three pathways give learners a clear framework for connecting ability, interest and future study.',
  },
  {
    title: 'Leadership with confidence',
    text: 'Boarding life, collaboration and community responsibility create the setting for young women to lead with empathy, discipline and purpose.',
  },
] as const;

export function AboutPage() {
  return (
    <>
      <PageHero
        context="About us"
        index="01"
        variant="split"
        title={<>Rooted in Kericho.<br /><em>Built for what’s next.</em></>}
        intro="Moi Tea Girls is a public girls’ boarding senior school in Belgut, Kericho County. Founded in 1996, its story links the heritage of Kenya’s tea country with a modern CBE education."
        tone="ivory"
        action={<LinkButton href="/contact" variant="green">Talk with the school</LinkButton>}
      />

      <section className="page-section about-history" aria-labelledby="history-title">
        <div className="container about-history__grid">
          <Reveal className="about-history__copy" direction="left">
            <span className="editorial-label">Our history</span>
            <h2 id="history-title" className="page-title">From a founding promise<br />to a <em>living school.</em></h2>
            <p className="lead">Moi Tea Girls was established in 1996 by the Kenya Tea Growers Association, creating a girls’ senior school within Kericho’s tea-growing community.</p>
            <p>The institution is publicly listed as a C1, girls-only boarding school serving Grades 10 to 12. In July 2026, KTGA reported the commissioning of a modern 192-place students’ dormitory—evidence of continued investment in boarding and learning infrastructure.</p>
            <SourceLink href={sources.history}>Read the published school history</SourceLink>
          </Reveal>

          <Reveal className="about-history__visual" direction="right" amount={0.12}>
            <SmartImage
              src="/images/kenya-fields.webp"
              alt="Representative aerial photograph of green Kenyan farmland, not the Moi Tea Girls campus"
              width={1800}
              height={1200}
              sizes="(max-width: 800px) 100vw, 52vw"
            />
            <div className="about-history__caption">
              <span>Belgut</span>
              <strong>Kericho County, Kenya</strong>
              <p>Representative tea-country landscape; not a verified view of the campus.</p>
            </div>
          </Reveal>
        </div>

        <div className="container history-line" aria-label="School timeline">
          <div className="history-line__item">
            <strong>1996</strong>
            <span>Founded by KTGA</span>
            <p>The school begins as a public girls’ senior school in Kericho.</p>
          </div>
          <div className="history-line__item">
            <strong>2025</strong>
            <span>Academic record reported</span>
            <p>Third-party reporting records 127 university-entry grades from 136 candidates.</p>
          </div>
          <div className="history-line__item">
            <strong>2026</strong>
            <span>Boarding investment</span>
            <p>KTGA reports a new 192-place dormitory commissioned in July.</p>
          </div>
        </div>
      </section>

      <section className="page-section about-purpose" aria-labelledby="purpose-title">
        <div className="container about-purpose__grid">
          <Reveal className="about-purpose__statement" direction="right">
            <span className="editorial-label">Purpose</span>
            <h2 id="purpose-title">Education that turns<br /><em>potential into direction.</em></h2>
            <p className="about-purpose__note">Editorial statement, not an official school mission.</p>
          </Reveal>
          <Reveal className="about-purpose__copy" direction="left" delay={0.08}>
            <p className="lead">Moi Tea Girls exists to help each learner find a rigorous academic route and carry it with confidence.</p>
            <p>That is the vision this website can state responsibly: a girls’ boarding education in which academic work, community responsibility and personal agency prepare young women to contribute beyond school.</p>
            <p>The school’s official mission and vision have not been verified from a primary source, so this statement is deliberately labelled as editorial rather than presented as school policy.</p>
            <LinkButton href="/academics" variant="ivory">Explore academics</LinkButton>
          </Reveal>
        </div>
      </section>

      <section className="page-section about-values" aria-labelledby="values-title">
        <div className="container">
          <Reveal className="about-values__header" direction="left">
            <span className="editorial-label">Values in practice</span>
            <h2 id="values-title" className="page-title">Four ideas drawn from<br /><em>the school’s story.</em></h2>
            <p>These are editorial interpretations of documented facts, not a claimed official values list.</p>
          </Reveal>
          <div className="about-values__list">
            {values.map((value, index) => (
              <Reveal key={value.title} className="value-row" delay={index * 0.05} amount={0.12}>
                <span className="value-row__number">{String(index + 1).padStart(2, '0')}</span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section about-leadership" aria-labelledby="leadership-title">
        <div className="container about-leadership__layout">
          <Reveal className="about-leadership__photo" direction="left" amount={0.12}>
            <SmartImage
              src="/images/student-corridor.webp"
              alt="Representative students moving between classes, not Moi Tea Girls students"
              width={1800}
              height={1202}
              sizes="(max-width: 800px) 100vw, 44vw"
            />
          </Reveal>
          <Reveal className="about-leadership__copy" direction="right" delay={0.08}>
            <span className="editorial-label">Leadership & administration</span>
            <h2 id="leadership-title" className="page-title">Current leadership,<br /><em>confirmed directly.</em></h2>
            <p className="lead">Public sources reviewed for this website conflict on the school’s current leadership team. Rather than publish an uncertain profile, we invite families to request current information from the school.</p>
            <p>For leadership contacts, current administration details and official school correspondence, email the published school address or call during working hours.</p>
            <div className="about-leadership__actions">
              <LinkButton href="mailto:moiteag@gmail.com?subject=Current%20leadership%20and%20administration%20information" variant="green">Request leadership details</LinkButton>
              <a className="text-action" href={sources.profile} target="_blank" rel="noopener noreferrer">
                View the public directory <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
