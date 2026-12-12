import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

export const Hero: React.FC = () => {
  const { scrollYProgress } = useScroll();

  // Parallax values for layered elements
  const photoScale = useTransform(scrollYProgress, [0, 0.4], [1, 1.05]);
  const titleX = useTransform(scrollYProgress, [0, 0.4], [0, -20]);
  const shapeRotate = useTransform(scrollYProgress, [0, 0.4], [0, 3]);

  return (
    <section
      id="hero"
      className="hero relative min-h-[85vh] h-screen overflow-hidden bg-ivory"
      aria-label="Hero section"
    >
      {/* Background colour field */}
      <div className="hero__bg" />

      {/* Large organic shapes behind everything */}
      <motion.div
        style={{ rotate: shapeRotate }}
        className="hero__shape hero__shape--ivory"
      />
      <motion.div
        style={{ rotate: shapeRotate, scale: useTransform(scrollYProgress, [0, 0.4], [1, 1.1]) }}
        className="hero__shape hero__shape--lime"
      />
      <div className="hero__shape hero__shape--tea" />
      <div className="hero__shape hero__shape--orange" />

      {/* Content wrapper */}
      <div className="hero__content container relative z-20">
        <div className="hero__grid">
          
          {/* Left: Supporting text + navigation kicker */}
          <div className="hero__left">
            <div className="hero__kicker">
              <span className="hero__kicker-text">C1 Public Girls' Boarding School</span>
              <span className="hero__kicker-dot"></span>
              <span className="hero__kicker-text">Kericho County, Kenya</span>
            </div>

            <div className="hero__support">
              <p className="hero__support-line">EXCELLENCE THROUGH EDUCATION</p>
              <p className="hero__support-line">ROOTED IN HERITAGE</p>
              <p className="hero__support-line">PREPARING TOMORROW'S LEADERS</p>
            </div>
          </div>

          {/* Center: Massive typography + central photograph */}
          <div className="hero__center">
            <div className="hero__type-wrapper">
              <motion.h1
                className="hero__main hero__main--tea"
                style={{ x: titleX }}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              >
                MOI
              </motion.h1>
              <motion.h1
                className="hero__main hero__main--lime"
                style={{ x: titleX }}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
              >
                TEA
              </motion.h1>
              <motion.h2
                className="hero__main hero__main--girls"
                style={{ x: titleX }}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
              >
                GIRLS
              </motion.h2>
            </div>

            <motion.div
              style={{ scale: photoScale }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.15, ease: 'easeOut' }}
              className="hero__photo-wrap"
            >
              <img
                src="https://images.unsplash.com/photo-1509062322274-38051858e1f9?auto=format&fit=crop&w=1600&q=80"
                alt="Students at Moi Tea Girls Secondary School"
                className="hero__photo"
                loading="eager"
                decoding="async"
              />
              <div className="hero__photo-overlay" />
              <div className="hero__location-badge">
                <span className="hero__location-text">Kericho County</span>
                <span className="hero__location-sep">•</span>
                <span className="hero__location-text">Rift Valley, Kenya</span>
              </div>
            </motion.div>
          </div>

          {/* Right: CTA */}
          <div className="hero__right">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
              className="hero__cta-wrap"
            >
              <a
                href="#admissions"
                className="hero__cta"
              >
                <span className="hero__cta-label">Apply for Admission</span>
                <span className="hero__cta-arrow">
                  <ArrowRight className="hero__cta-icon" />
                </span>
              </a>
              <a
                href="#introduction"
                className="hero__cta hero__cta--outline"
              >
                Discover More
              </a>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="hero__scroll"
      >
        <a href="#introduction" className="hero__scroll-link">
          <span className="hero__scroll-text">Scroll to Explore</span>
          <span className="hero__scroll-arrow">
            <ArrowRight className="hero__scroll-icon" />
          </span>
        </a>
      </motion.div>
    </section>
  );
};