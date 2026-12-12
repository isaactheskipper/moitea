import { motion } from 'framer-motion';
import './LifeAtMoiTea.css';

const moments = [
  {
    label: 'Morning Assembly',
    caption: 'Each day begins with unity, purpose, and shared aspiration.',
    image:
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=80',
    wide: false,
  },
  {
    label: 'Classroom Learning',
    caption: 'Engaged, curious minds in every lesson.',
    image:
      'https://images.unsplash.com/photo-1517458691013-60499859211a?auto=format&fit=crop&w=1000&q=80',
    wide: true,
  },
  {
    label: 'Study & Revision',
    caption: 'Dedicated study hours that prepare for excellence.',
    image:
      'https://images.unsplash.com/photo-1544717297-fa652069714c?auto=format&fit=crop&w=800&q=80',
    wide: false,
  },
  {
    label: 'Community Spirit',
    caption: 'Sisterhood and support that last a lifetime.',
    image:
      'https://images.unsplash.com/photo-1523406076196-ef810978f201?auto=format&fit=crop&w=1000&q=80',
    wide: false,
  },
];

export const LifeAtMoiTea: React.FC = () => {
  return (
    <section
      id="life"
      className="life relative overflow-hidden"
      aria-labelledby="life-heading"
    >
      <div className="life__shape life__shape--tea" />
      <div className="life__shape life__shape--lime" />

      <div className="container relative z-10">
        <div className="life__header text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="life__kicker"
          >
            School Life
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="life__title"
          >
            Life at Moi Tea
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="life__subtitle"
          >
            From morning assembly to evening study, every moment at Moi Tea is
            shaped by purpose, community, and the pursuit of excellence.
          </motion.p>
        </div>

        <div className="life__gallery">
          {moments.map((moment, i) => (
            <motion.div
              key={moment.label}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.08 }}
              className={`life__item life__item--${moment.wide ? 'wide' : 'standard'}`}
            >
              <div className="life__card">
                <div className="life__image-wrap">
                  <img
                    src={moment.image}
                    alt={moment.label}
                    className="life__image"
                    loading="lazy"
                  />
                  <div className="life__image-overlay" />
                </div>
                <div className="life__content">
                  <span className="life__label">{moment.label}</span>
                  <h3 className="life__caption">{moment.caption}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};