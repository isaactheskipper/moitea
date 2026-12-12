import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { CountUp } from '../components/CountUp';
import { SourceLink } from '../components/SourceLink';
import { sources } from '../data/school';
import '../styles/facilities.css';

export function Facilities() {
  return (
    <section id="facilities" className="facilities section" aria-labelledby="facilities-title">
      <div className="container">
        <div className="facilities__layout">
          <Reveal className="facilities__copy" direction="right">
            <span className="section-kicker">06 · School facilities</span>
            <h2 id="facilities-title" className="editorial-title">
              Room for<br /><em>a new chapter.</em>
            </h2>
            <p className="lead">
              In July 2026, KTGA announced the commissioning of a modern 192-place students’ dormitory at Moi Tea Girls.
            </p>
            <p>
              The project adds a documented new chapter to the school’s boarding provision and to the tea community’s long-running investment in education.
            </p>
            <SourceLink href={sources.dormitory}>Read KTGA’s dormitory announcement</SourceLink>

            <dl className="facilities__facts">
              <div><dt>Facility</dt><dd>Students’ dormitory</dd></div>
              <div><dt>Reported capacity</dt><dd>192 places</dd></div>
              <div><dt>Commissioned</dt><dd>July 2026</dd></div>
            </dl>

            <Link className="facilities__contact" to="/contact">
              Ask about the current campus inventory <ArrowRight aria-hidden="true" />
            </Link>
          </Reveal>

          <Reveal className="facilities__visual" direction="left" amount={0.12}>
            <div className="facilities__visual-top">
              <span>Boarding / 2026</span>
              <span>KTGA</span>
            </div>
            <div className="facilities__number">
              <strong>
                <CountUp value={192} decimals={0} />
              </strong>
              <span>student places</span>
            </div>
            <div className="facilities__grid" aria-hidden="true">
              {Array.from({ length: 24 }, (_, index) => <span key={index} />)}
            </div>
            <div className="facilities__visual-bottom">
              <span>Commissioned</span>
              <strong>July 2026</strong>
            </div>
          </Reveal>
        </div>

        <Reveal className="facilities__investment" amount={0.15}>
          <p>More than <strong>KSh 100m</strong></p>
          <span>in infrastructure investment since 1996, as reported by KTGA.</span>
        </Reveal>
      </div>
    </section>
  );
}
