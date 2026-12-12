import { motion } from 'framer-motion';
import './Facilities.css';

const facilities = [
  {
    title: 'Science Laboratories',
    description:
      'Well-equipped labs for biology, chemistry, and physics practicals supporting the STEM pathway.',
    image:
      'https://images.unsplash.com/photo-1582705872376-622e00cd8939?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Library & Resource Centre',
    description:
      'A quiet, well-stocked space for research, reading, and independent study.',
    image:
      'https://images.unsplash.com/photo-1521587760476-6912b4cb42ff?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Boarding Facilities',
    description:
      'Comfortable, supervised dormitories that provide a safe home away from home.',
    image:
      'https://images.unsplash.com/photo-1518389904983-7e7bb4de023e?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Sports Grounds',
    description:
      'Fields and courts for athletics, ball games, and physical education.',
    image:
      'https://images.unsplash.com/photo-1579974338688-68b92fb6fe31?auto=format&fit=crop&w=1000&q=80',
  },
];

export const Facilities: React.FC = () => {
  return (
    <section
      id="facilities"
      className="facilities relative overflow-hidden"
      aria-labelledby="facilities-heading"
    >
      <div className="facilities__shape facilities__shape--tea" />
      <div className="facilities__shape facilities__shape--orange" />

      <div className="container relative z-10">
        <div className="facilities__header text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="facilities__kicker"
          >
            Our Facilities
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="facilities__title"
          >
            Built for Learning
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="facilities__subtitle"
          >
            Our campus facilities support every pathway and every student&rsquo;s
            journey &mdash; from laboratories to libraries, dormitories to sports
            grounds.
          </motion.p>
        </div>

        <div className="facilities__grid">
          {facilities.map((facility, i) => (
            <motion.div
              key={facility.title}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="facilities__item"
            >
              <div className="facilities__card">
                <div className="facilities__image-wrap">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="facilities__image"
                    loading="lazy"
                  />
                  <div className="facilities__image-overlay" />
                </div>
                <div className="facilities__content">
                  <h3 className="facilities__title">{facility.title}</h3>
                  <p className="facilities__desc">{facility.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};