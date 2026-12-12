import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { SmartImage } from '../components/SmartImage';
import { CountUp } from '../components/CountUp';
import '../styles/hero.css';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 20]);

  const rise = (delay: number) => ({
    initial: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  const line = (delay: number) => ({
    initial: reduceMotion ? { y: '0%' } : { y: '112%' },
    animate: { y: '0%' },
    transition: { duration: 1.05, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section ref={sectionRef} id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__disk" aria-hidden="true" />
      <div className="hero__orbit" aria-hidden="true" />

      {/* Abstract organic background shapes — cohesive layered editorial composition */}
      <div className="hero__background-shapes" aria-hidden="true">
        <div className="hero__shape hero__shape--top-left" />
        <div className="hero__shape hero__shape--bottom-right" />
        <div className="hero__shape hero__shape--accent-top-right" />
        <div className="hero__shape hero__shape--accent-bottom-left" />
        <div className="hero__shape hero__shape--line-top-right" />
        <div className="hero__shape hero__shape--dots-bottom-left" />
        <div className="hero__shape hero__shape--dots-top-right" />
      </div>

      <div className="hero__meta">
        <span className="hero__meta-place">
          Kericho County, Kenya
          <i aria-hidden="true" />
          Est. 1996
        </span>
        <span className="hero__meta-type">C1 public girls’ boarding senior school · Grades 10–12</span>
      </div>

      <div className="hero__stage">
        <h1 id="hero-title" className="hero__title" aria-label="Moi Tea Girls">
          <span className="hero__line" aria-hidden="true">
            <motion.span {...line(0.08)}>Moi</motion.span>
          </span>
          <span className="hero__line hero__line--indent" aria-hidden="true">
            <motion.span {...line(0.16)}>Tea</motion.span>
          </span>
          <span className="hero__line" aria-hidden="true">
            <motion.span {...line(0.24)}>
              Girls<span className="hero__period">.</span>
            </motion.span>
          </span>
        </h1>

        <motion.div
          className="hero__portrait"
          style={{ y: portraitY }}
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hero__portrait-halo" aria-hidden="true" />
          <span className="hero__portrait-orbit" aria-hidden="true" />
          <div className="hero__portrait-glow" aria-hidden="true" />
          <SmartImage
            src="/images/hero-student.webp"
            alt="Representative portrait of a confident school student; not a Moi Tea Girls student"
            width={1071}
            height={1794}
            fit="contain"
            responsive={false}
            eager
            className="hero__portrait-image hero__student-image"
          />
        </motion.div>

        <motion.div className="hero__intro" {...rise(0.58)}>
          <span className="hero__intro-label">A school of consequence</span>
          <p>
            Rooted in Kenya’s tea country since 1996, Moi Tea Girls prepares young women
            for lives of purpose, rigour and leadership.
          </p>
        </motion.div>
      </div>

      <motion.div className="hero__bottom" {...rise(0.7)}>
        <div className="hero__bottom-main">
          <div className="hero__actions">
            <Link to="/about" className="button button--green">
              <span className="button__label">Explore the school</span>
              <span className="button__icon" aria-hidden="true"><ArrowDown /></span>
            </Link>
          </div>
          <div className="hero__aside">
            <span className="hero__photo-note">
              Representative photograph · not a Moi Tea student
            </span>
            <a className="hero__scroll" href="#about">
              Scroll to explore
              <ArrowDown aria-hidden="true" />
            </a>
          </div>
        </div>

        <dl className="hero__facts">
          <div>
            <dt>Founded</dt>
            <dd>
              <CountUp value={1996} decimals={0} />
            </dd>
          </div>
          <div>
            <dt>School</dt>
            <dd>C1 · Public</dd>
          </div>
          <div>
            <dt>Boarding</dt>
            <dd>Girls only</dd>
          </div>
        </dl>
      </motion.div>
    </section>
  );
}
