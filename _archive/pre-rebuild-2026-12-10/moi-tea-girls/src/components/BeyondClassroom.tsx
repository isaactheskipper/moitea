import { motion } from 'framer-motion';
import './BeyondClassroom.css';

const activities = [
  {
    title: 'Sports & Athletics',
    description:
      'Track and field, ball games, and inter-house competitions that build teamwork, discipline, and physical excellence.',
    image:
      'https://images.unsplash.com/photo-1517373170262-5e7bc809201e?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Clubs & Societies',
    description:
      'Drama, music, debate, science club, and religious societies that nurture talent, confidence, and leadership.',
    image:
      'https://images.unsplash.com/photo-1544717297-fa652069714c?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Leadership Development',
    description:
      'Student council, prefect body, and peer mentorship programmes that prepare girls for positions of influence.',
    image:
      'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1000&q=80',
  },
];

export const BeyondClassroom: React.FC = () => {
  return (
    <section
      id="beyond-classroom"
      className="beyond relative overflow-hidden"
      aria-labelledby="beyond-heading"
    >
      <div className="beyond__shape beyond__shape--tea" />
      <div className="beyond__shape beyond__shape--orange" />

      <div className="container relative z-10">
        <div className="beyond__header">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="beyond__kicker"
          >
            Beyond the Classroom
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="beyond__title"
          >
            Developing the Whole Girl
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="beyond__subtitle"
          >
            Education at Moi Tea extends far beyond academics. Through sports,
            clubs, and leadership opportunities, our students discover their
            talents, build confidence, and develop the character to lead.
          </motion.p>
        </div>

        <div className="beyond__grid">
          {activities.map((activity, i) => (
            <motion.div
              key={activity.title}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="beyond__item"
            >
              <div className="beyond__card">
                <div className="beyond__image-wrap">
                  <img
                    src={activity.image}
                    alt={activity.title}
                    className="beyond__image"
                    loading="lazy"
                  />
                  <div className="beyond__image-overlay" />
                </div>
                <div className="beyond__content">
                  <h3 className="beyond__title">{activity.title}</h3>
                  <p className="beyond__desc">{activity.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};