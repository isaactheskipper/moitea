import { Reveal } from '../components/Reveal';
import { CountUp } from '../components/CountUp';
import { SmartImage } from '../components/SmartImage';
import { SourceLink } from '../components/SourceLink';
import { sources } from '../data/school';
import '../styles/academics.css';

const gradeDistribution = [
  { grade: 'A', count: 3 },
  { grade: 'A−', count: 12 },
  { grade: 'B+', count: 19 },
  { grade: 'B', count: 43 },
  { grade: 'B−', count: 35 },
  { grade: 'C+', count: 15 },
];

export function Academics() {
  return (
    <section id="academics" className="academics section" aria-labelledby="academics-title">
      <div className="container">
        <div className="academics__header">
          <Reveal className="academics__score" direction="left">
            <span className="section-kicker">02 · Academic excellence</span>
            <strong>
              <CountUp value={8.66} />
            </strong>
            <span className="academics__score-label">Reported KCSE mean · 2025</span>
            <SourceLink href={sources.results}>Review the published results</SourceLink>
          </Reveal>

          <Reveal className="academics__intro" direction="right">
            <h2 id="academics-title" className="editorial-title">
              Academic work,<br /><em>measured with purpose.</em>
            </h2>
            <p className="lead">
              A reported 127 of 136 candidates achieved C+ or above in the 2025 KCSE cohort.
            </p>
            <p>
              The directory-reported core combines English, Kiswahili or Kenyan Sign Language, Mathematics and Community Service Learning. Pathway-specific subjects complete the Senior School programme.
            </p>
            <SourceLink href={sources.profile}>See the Senior School directory</SourceLink>
          </Reveal>
        </div>

        <div className="academics__record">
          <Reveal className="academics__photo" direction="right" amount={0.12}>
            <SmartImage
              src="/images/academic-collaboration.webp"
              alt="Representative Nigerian students collaborating in a classroom, not Moi Tea Girls students"
              width={1800}
              height={1202}
              sizes="(max-width: 768px) 100vw, 42vw"
            />
          </Reveal>

          <Reveal className="academics__grades" direction="left" amount={0.12}>
            <div className="academics__grades-heading">
              <h3>2025 grade distribution</h3>
              <span>Third-party reported outcomes</span>
            </div>
            <div className="academics__grade-list">
              {gradeDistribution.map(({ grade, count }) => (
                <div className="academics__grade" key={grade}>
                  <span className="academics__grade-name">{grade}</span>
                  <span className="academics__grade-track" aria-hidden="true">
                    <span style={{ width: `${(count / 43) * 100}%` }} />
                  </span>
                  <strong>
                    <CountUp value={count} decimals={0} />
                  </strong>
                </div>
              ))}
            </div>
            <p className="academics__note">
              Grades shown are A through C+. The published cohort also includes 5 C, 3 C− and 1 D+.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
