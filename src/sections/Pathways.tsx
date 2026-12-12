import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Reveal } from '../components/Reveal';
import { SourceLink } from '../components/SourceLink';
import { pathways, sources } from '../data/school';
import '../styles/pathways.css';

export function Pathways() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const wordX = useTransform(scrollYProgress, [0, 1], [reduceMotion ? '0%' : '5%', reduceMotion ? '0%' : '-20%']);

  return (
    <section ref={sectionRef} id="pathways" className="pathways section" aria-labelledby="pathways-title">
      <motion.div className="pathways__background-word" style={{ x: wordX }} aria-hidden="true">
        PATHWAYS
      </motion.div>
      <div className="container">
        <div className="pathways__header">
          <Reveal direction="left">
            <span className="section-kicker">03 · CBE pathways</span>
            <h2 id="pathways-title" className="section-title">
              Three pathways.<br />One decision: <em>hers.</em>
            </h2>
          </Reveal>
          <Reveal className="pathways__intro" direction="right">
            <p className="lead">
              Senior School gives learners the language to connect ability, interest and aspiration.
            </p>
            <p>
              Moi Tea’s C1 directory entry includes all three pathways. Current subject combinations should always be confirmed with the school.
            </p>
            <SourceLink href={sources.pathways}>Review Ministry pathway guidance</SourceLink>
          </Reveal>
        </div>

        <div className="pathways__list">
          {pathways.map((pathway, index) => (
            <Reveal key={pathway.name} delay={index * 0.05} amount={0.12}>
              <article className="pathway-row">
                <span className="pathway-row__number">{pathway.number}</span>
                <div className="pathway-row__name">
                  <h3>{pathway.name}</h3>
                  <span>{pathway.fullName}</span>
                </div>
                <div className="pathway-row__details">
                  <p>{pathway.description}</p>
                  <ul aria-label={`${pathway.name} tracks`}>
                    {pathway.tracks.map((track) => <li key={track}>{track}</li>)}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
