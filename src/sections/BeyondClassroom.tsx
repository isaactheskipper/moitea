import { Reveal } from '../components/Reveal';
import { SmartImage } from '../components/SmartImage';
import { SourceLink } from '../components/SourceLink';
import { sources } from '../data/school';
import '../styles/beyond.css';

export function BeyondClassroom() {
  return (
    <section id="beyond-classroom" className="beyond section" aria-labelledby="beyond-title">
      <div className="container">
        <div className="beyond__header">
          <Reveal direction="left">
            <span className="section-kicker">04 · Beyond the classroom</span>
            <h2 id="beyond-title" className="editorial-title">
              Beyond<br /><em>the timetable.</em>
            </h2>
          </Reveal>
          <Reveal className="beyond__intro" direction="right">
            <p className="lead">
              Creative and athletic disciplines have a defined place in the CBE Arts & Sports pathway.
            </p>
            <p>
              For Moi Tea’s current clubs, teams and seasonal programme, contact the school directly. No activity is claimed here without a public source.
            </p>
            <SourceLink href={sources.pathways}>Read about Arts & Sports in CBE</SourceLink>
          </Reveal>
        </div>

        <div className="beyond__composition">
          <Reveal className="beyond__sports" direction="right" amount={0.12}>
            <SmartImage
              src="/images/sports-students.webp"
              alt="Representative students smiling on a sports court, not Moi Tea Girls students or facilities"
              width={1800}
              height={1106}
              sizes="(max-width: 768px) 100vw, 58vw"
            />
            <div className="beyond__sports-label" aria-hidden="true">
              <span>Arts</span><span>Sport</span><span>Service</span>
            </div>
          </Reveal>

          <div className="beyond__side">
            <Reveal className="beyond__science" direction="left" delay={0.08} amount={0.12}>
              <SmartImage
                src="/images/stem-student.webp"
                alt="Representative science student writing equations, not a Moi Tea Girls student or laboratory"
                width={1400}
                height={1960}
                sizes="(max-width: 768px) 100vw, 30vw"
              />
            </Reveal>
            <Reveal className="beyond__principles" direction="left" delay={0.14}>
              <div><span>01</span><strong>Creative expression</strong></div>
              <div><span>02</span><strong>Sports & recreation</strong></div>
              <div><span>03</span><strong>Community service learning</strong></div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
