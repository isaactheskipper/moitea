import { motion } from 'framer-motion';
import './Introduction.css';

export const Introduction: React.FC = () => {
  return (
    <section
      id="introduction"
      className="intro relative overflow-hidden"
      aria-labelledby="intro-heading"
    >
      <div className="intro__shape intro__shape--tea" />
      <div className="intro__shape intro__shape--lime" />

      <div className="container relative z-10">
        <div className="intro__grid">
          {/* Editorial text block */}
          <div className="intro__text">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="intro__kicker"
            >
              About Moi Tea
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
              className="intro__title"
            >
              Building on a Legacy of Excellence
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
              className="intro__body"
            >
              <p className="intro__para">
                Founded in 1996 by the Kenya Tea Growers Association, Moi Tea Girls
                Secondary School has grown from a modest beginning into one of
                Kericho County&rsquo;s most respected girls&rsquo; boarding schools.
              </p>
              <p className="intro__para">
                Located in Belgut Constituency, approximately 13 km from Kericho
                town, the school sits within the heart of Kenya&rsquo;s renowned
                tea-growing region.
              </p>
              <p className="intro__para intro__para--last">
                Today, as a C1 public Senior School under Kenya&rsquo;s
                Competency-Based Education (CBE) system, we offer Grades 10&ndash;12
                across all three pathways: STEM, Social Sciences, and Arts &amp;
                Sports Science. Our mission is to raise every girl to excel &mdash;
                academically, personally, and as a leader in her community.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
              className="intro__stats"
            >
              <div className="intro__stat">
                <span className="intro__stat-number">1996</span>
                <span className="intro__stat-label">Founded</span>
              </div>
              <div className="intro__stat">
                <span className="intro__stat-number">C1</span>
                <span className="intro__stat-label">Classification</span>
              </div>
              <div className="intro__stat">
                <span className="intro__stat-number">3</span>
                <span className="intro__stat-label">Pathways</span>
              </div>
              <div className="intro__stat">
                <span className="intro__stat-number">Boarding</span>
                <span className="intro__stat-label">Girls Only</span>
              </div>
            </motion.div>
          </div>

          {/* Asymmetric image block */}
          <div className="intro__image">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
              className="intro__image-wrap intro__image-wrap--main"
            >
              <img
                src="https://images.unsplash.com/photo-1523406076196-ef810978f201?auto=format&fit=crop&w=1000&q=80"
                alt="Moi Tea Girls school campus"
                className="intro__image-img"
                loading="lazy"
              />
              <div className="intro__image-caption">
                Surrounded by lush tea plantations in Kericho&rsquo;s cool
                highlands.
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
              className="intro__image-wrap intro__image-wrap--overlay"
            >
              <img
                src="https://images.unsplash.com/photo-1517458691013-60499859211a?auto=format&fit=crop&w=600&q=80"
                alt="Students studying"
                className="intro__image-img"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};