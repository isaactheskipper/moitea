import { ArrowUpRight } from 'lucide-react';
import { LinkButton } from '../components/LinkButton';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { SmartImage } from '../components/SmartImage';
import { SourceLink } from '../components/SourceLink';
import { pathways, sources } from '../data/school';

const gradeDistribution = [
  { grade: 'A', count: 3 },
  { grade: 'A−', count: 12 },
  { grade: 'B+', count: 19 },
  { grade: 'B', count: 43 },
  { grade: 'B−', count: 35 },
  { grade: 'C+', count: 15 },
] as const;

const coreSubjects = [
  'English',
  'Kiswahili or Kenyan Sign Language',
  'Mathematics',
  'Community Service Learning',
] as const;

export function AcademicsPage() {
  return (
    <>
      <PageHero
        context="Academics"
        index="02"
        variant="poster"
        title={<>Learning with rigour.<br /><em>Growing with purpose.</em></>}
        intro="Moi Tea Girls offers the three Senior School pathways within the Competency-Based Curriculum, with a reported 2025 KCSE cohort showing strong university-entry performance."
        tone="charcoal"
        action={<LinkButton href="#academic-record" variant="orange">View the academic record</LinkButton>}
      />

      <section id="academic-record" className="page-section academics-record" aria-labelledby="academic-record-title">
        <div className="container academics-record__grid">
          <Reveal className="academics-record__score" direction="left">
            <span className="editorial-label">Reported 2025 KCSE</span>
            <strong>8.66</strong>
            <span>Mean points</span>
            <div className="academics-record__cohort">
              <span><b>127</b> of 136 candidates</span>
              <span>achieved C+ or above</span>
            </div>
            <SourceLink href={sources.results}>Review the published results</SourceLink>
          </Reveal>

          <Reveal className="academics-record__copy" direction="right" delay={0.08}>
            <span className="editorial-label">Academic excellence</span>
            <h2 id="academic-record-title" className="page-title">A record published<br /><em>with context.</em></h2>
            <p className="lead">The 2025 outcomes are third-party reported school results, not a live KNEC feed.</p>
            <p>Education News Hub reports 136 candidates, 127 with C+ or above, a mean of 8.66 and a 93.38% university-entry rate. Every figure on this page is linked to its original report.</p>
            <div className="academics-record__grades" aria-label="Reported grade distribution">
              {gradeDistribution.map(({ grade, count }) => (
                <div key={grade}>
                  <span>{grade}</span>
                  <i aria-hidden="true"><b style={{ width: `${(count / 43) * 100}%` }} /></i>
                  <strong>{count}</strong>
                </div>
              ))}
            </div>
            <small>Grades shown are A through C+. The published cohort also includes 5 C, 3 C− and 1 D+.</small>
          </Reveal>
        </div>
      </section>

      <section className="page-section academics-curriculum" aria-labelledby="curriculum-title">
        <div className="container academics-curriculum__grid">
          <Reveal className="academics-curriculum__copy" direction="right">
            <span className="editorial-label">Curriculum</span>
            <h2 id="curriculum-title" className="page-title">A common core.<br /><em>Three routes forward.</em></h2>
            <p className="lead">The directory-reported compulsory core combines language, mathematics and Community Service Learning.</p>
            <p>Specific subject combinations should always be confirmed with the school rather than inferred from the national pathway list.</p>
            <SourceLink href={sources.profile}>See the school’s Senior School profile</SourceLink>
          </Reveal>

          <Reveal className="academics-curriculum__subjects" direction="left" delay={0.08}>
            <span>Compulsory core</span>
            <ol>
              {coreSubjects.map((subject, index) => (
                <li key={subject}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{subject}</strong>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="page-section academics-pathways" aria-labelledby="academics-pathways-title">
        <div className="container">
          <Reveal className="academics-pathways__header" direction="left">
            <span className="editorial-label">Academic programmes</span>
            <h2 id="academics-pathways-title" className="page-title">Choose the questions<br /><em>she wants to pursue.</em></h2>
          </Reveal>
          <div className="academics-pathways__list">
            {pathways.map((pathway, index) => (
              <Reveal key={pathway.name} className="academic-pathway" delay={index * 0.05} amount={0.12}>
                <span className="academic-pathway__number">{pathway.number}</span>
                <div className="academic-pathway__name">
                  <h3>{pathway.name}</h3>
                  <span>{pathway.fullName}</span>
                </div>
                <div className="academic-pathway__content">
                  <p>{pathway.description}</p>
                  <ul aria-label={`${pathway.name} tracks`}>
                    {pathway.tracks.map((track) => <li key={track}>{track}</li>)}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="academics-pathways__source" amount={0.15}>
            <a href={sources.pathways} target="_blank" rel="noopener noreferrer">
              Review Ministry pathway guidance <ArrowUpRight aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </section>

      <section className="page-section academics-learning" aria-labelledby="learning-title">
        <div className="container academics-learning__grid">
          <Reveal className="academics-learning__visual" direction="right" amount={0.12}>
            <SmartImage
              src="/images/academic-collaboration.webp"
              alt="Representative students collaborating in a classroom, not Moi Tea Girls students"
              width={1800}
              height={1202}
              sizes="(max-width: 800px) 100vw, 56vw"
            />
            <div className="academics-learning__image-label" aria-hidden="true">LEARN / TOGETHER</div>
          </Reveal>
          <Reveal className="academics-learning__copy" direction="left" delay={0.08}>
            <span className="editorial-label">Learning environment</span>
            <h2 id="learning-title" className="page-title">Professional learning<br /><em>at school level.</em></h2>
            <p className="lead">In April 2026, Moi Tea Girls hosted 120 senior-school teachers for a three-day CEMASTEA programme on responsible AI in CBE classrooms.</p>
            <p>That reported training illustrates a wider learning environment: teachers examining practical delivery, responsible technology use and the shared craft of teaching.</p>
            <SourceLink href={sources.aiTraining}>Read the Kenya News Agency report</SourceLink>
          </Reveal>
        </div>
      </section>

      <section className="page-section academics-activities" aria-labelledby="academic-activities-title">
        <div className="container academics-activities__layout">
          <Reveal direction="left">
            <span className="editorial-label">Academic activities</span>
            <h2 id="academic-activities-title" className="page-title">Learning that reaches<br /><em>beyond the page.</em></h2>
          </Reveal>
          <Reveal className="academics-activities__items" direction="right" delay={0.08}>
            <div>
              <h3>Community Service Learning</h3>
              <p>Part of the directory-reported compulsory core, connecting learning with responsibility in the community.</p>
            </div>
            <div>
              <h3>Arts & Sports pathway</h3>
              <p>Creative and athletic disciplines have a defined place in Senior School. Current teams and activities should be confirmed with the school.</p>
            </div>
            <div>
              <h3>Responsible technology</h3>
              <p>The 2026 CEMASTEA programme focused on practical, responsible uses of AI in CBE teaching.</p>
            </div>
            <LinkButton href="/student-life" variant="green">See student life</LinkButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}
