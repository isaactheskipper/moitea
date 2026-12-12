import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Reveal } from '../components/Reveal';
import { CountUp } from '../components/CountUp';
import { SmartImage } from '../components/SmartImage';
import { SourceLink } from '../components/SourceLink';
import { sources } from '../data/school';
import '../styles/about.css';

export function About() {
  const mediaRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: mediaRef, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], [reduceMotion ? 0 : -22, reduceMotion ? 0 : 22]);

  return (
    <section id="about" className="about section" aria-labelledby="about-title">
      <div className="container">
        <div className="about__intro">
          <Reveal className="about__index" direction="none">
            <span className="about__chapter" aria-hidden="true">01</span>
            <span className="about__index-label">About<br />Moi Tea</span>
            <span className="about__index-line" aria-hidden="true" />
          </Reveal>

          <Reveal className="about__headline" direction="left">
            <h2 id="about-title" className="editorial-title">
              A girls’ school<br /><em>rooted in Kericho.</em>
            </h2>
          </Reveal>

          <div className="about__copy">
            <Reveal direction="right">
              <p className="lead">
                Moi Tea Girls began in 1996, founded by the Kenya Tea Growers Association in the heart of Kenya’s tea country.
              </p>
              <p className="measure">
                Today, the institution is a C1 public girls’ boarding senior school in Belgut, Kericho County. Its story connects a public education mission with the sustained support of the tea-growing community.
              </p>
              <SourceLink href={sources.ktga}>Read about KTGA’s educational work</SourceLink>
            </Reveal>

            <Reveal className="about__facts" delay={0.08}>
              <div>
                <strong>
                  <CountUp value={1996} decimals={0} />
                </strong>
                <span>Founded by KTGA</span>
              </div>
              <div>
                <strong>C1</strong>
                <span>Public Senior School</span>
              </div>
              <div>
                <strong>10–12</strong>
                <span>Grades under CBE</span>
              </div>
            </Reveal>
          </div>
        </div>

        <div ref={mediaRef} className="about__media">
          <Reveal className="about__photo" direction="right" amount={0.1}>
            <motion.div className="about__photo-motion" style={{ y: imageY }}>
              <SmartImage
                src="/images/kenya-fields.webp"
                alt="Representative aerial photograph of green farmland in Kenya, not the Moi Tea campus"
                width={1800}
                height={1200}
                sizes="(max-width: 768px) 100vw, 66vw"
              />
            </motion.div>
          </Reveal>
          <Reveal className="about__place" direction="left" delay={0.12} amount={0.1}>
            <span className="about__place-number">KE</span>
            <div>
              <span>Belgut · Kericho</span>
              <h3>Public education.<br />Girls’ boarding.<br />A shared future.</h3>
              <p>Rift Valley, Kenya</p>
            </div>
            <SourceLink href={sources.history}>Read the published school guide</SourceLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
