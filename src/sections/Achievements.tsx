import { Reveal } from '../components/Reveal';
import { CountUp } from '../components/CountUp';
import { SourceLink } from '../components/SourceLink';
import { milestones } from '../data/school';
import '../styles/achievements.css';

export function Achievements() {
  return (
    <section id="achievements" className="achievements section" aria-labelledby="achievements-title">
      <div className="container">
        <div className="achievements__header">
          <Reveal direction="left">
            <span className="section-kicker">07 · Achievements</span>
            <h2 id="achievements-title" className="editorial-title">
              A record<br /><em>worth reading.</em>
            </h2>
          </Reveal>
          <Reveal className="achievements__intro" direction="right">
            <p className="lead">Documented milestones.<br />Every figure has a source.</p>
            <p>Academic outcomes are identified as third-party school reporting, not as a live KNEC feed.</p>
          </Reveal>
        </div>

        <div className="achievements__milestones">
          {milestones.map((milestone, index) => {
            // Parse the milestone value into a numeric target and optional suffix.
            const match = milestone.value.match(/^([\d.,]+)(%|[^\d]*)$/);
            const numericValue = match ? Number(match[1].replace(/,/g, '')) : 0;
            const suffix = match ? match[2] : '';
            const isPercent = suffix === '%';
            return (
              <Reveal key={milestone.year} className="achievement" delay={index * 0.07} amount={0.15}>
                <div className="achievement__year">{milestone.year}</div>
                <strong className="achievement__value">
                  <CountUp value={numericValue} suffix={isPercent ? '%' : ''} decimals={isPercent ? 2 : undefined} />
                </strong>
                <h3>{milestone.title}</h3>
                <p>{milestone.note}</p>
                <SourceLink href={milestone.source}>{milestone.sourceLabel}</SourceLink>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
