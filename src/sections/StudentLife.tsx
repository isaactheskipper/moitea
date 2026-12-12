import { Reveal } from '../components/Reveal';
import { SmartImage } from '../components/SmartImage';
import '../styles/student-life.css';

export function StudentLife() {
  return (
    <section id="student-life" className="student-life section" aria-labelledby="student-life-title">
      <div className="container">
        <div className="student-life__header">
          <Reveal direction="left">
            <span className="section-kicker">05 · Student life</span>
            <h2 id="student-life-title" className="section-title">Life at Moi Tea</h2>
          </Reveal>
          <Reveal className="student-life__statement" direction="right">
            <p>A boarding community<br /><em>in Kenya’s tea country.</em></p>
          </Reveal>
        </div>

        <div className="student-life__mosaic">
          <Reveal className="student-life__image student-life__image--main" direction="right" amount={0.1}>
            <SmartImage
              src="/images/student-community.webp"
              alt="Representative Nigerian students sharing a joyful moment, not Moi Tea Girls students"
              width={1800}
              height={1202}
              sizes="(max-width: 768px) 100vw, 58vw"
            />
          </Reveal>
          <Reveal className="student-life__image student-life__image--corridor" direction="left" delay={0.08} amount={0.1}>
            <SmartImage
              src="/images/student-corridor.webp"
              alt="Representative Nigerian students moving between classes, not Moi Tea Girls students"
              width={1800}
              height={1202}
              sizes="(max-width: 768px) 100vw, 38vw"
            />
          </Reveal>
          <Reveal className="student-life__image student-life__image--friends" direction="left" delay={0.14} amount={0.1}>
            <SmartImage
              src="/images/student-friendship.webp"
              alt="Representative Ghanaian students smiling together in a classroom, not Moi Tea Girls students"
              width={1800}
              height={1286}
              sizes="(max-width: 768px) 100vw, 38vw"
            />
          </Reveal>
          <Reveal className="student-life__note" direction="right" delay={0.1} amount={0.1}>
            <span>Girls only · Boarding · Belgut</span>
            <p className="student-life__note-title">
              A place to learn,<br />a community to belong to,<br />a foundation for what comes next.
            </p>
            <p>Editorial perspective on the school’s boarding identity.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
