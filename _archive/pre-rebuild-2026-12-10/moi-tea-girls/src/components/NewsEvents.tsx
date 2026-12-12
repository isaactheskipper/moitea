import { motion } from 'framer-motion';
import './NewsEvents.css';

const events = [
  {
    date: 'Jan 2026',
    title: 'KCSE 2025 Results Celebration',
    description:
      'Celebrating 93.38% university transition with 3 A grades and 12 A-minuses.',
    image:
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=80',
  },
  {
    date: 'Apr 2026',
    title: 'CEMASTEA AI Training',
    description:
      'Hosted AI-in-education training for 120 Senior School teachers from Kericho County.',
    image:
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1000&q=80',
  },
  {
    date: 'Term 1 2026',
    title: 'Opening Day',
    description:
      'Welcome back to all students for a new term of learning and growth.',
    image:
      'https://images.unsplash.com/photo-1509062322274-38051858e1f9?auto=format&fit=crop&w=1000&q=80',
  },
];

export const NewsEvents: React.FC = () => {
  return (
    <section
      id="news"
      className="news relative overflow-hidden"
      aria-labelledby="news-heading"
    >
      <div className="news__shape news__shape--tea" />
      <div className="news__shape news__shape--orange" />

      <div className="container relative z-10">
        <div className="news__header text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="news__kicker"
          >
            News & Events
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="news__title"
          >
            What's Happening
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="news__subtitle"
          >
            Stay connected with the latest announcements, events, and updates
            from Moi Tea Girls Senior School.
          </motion.p>
        </div>

        <div className="news__grid">
          {events.map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="news__item"
            >
              <div className="news__card">
                <div className="news__image-wrap">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="news__image"
                    loading="lazy"
                  />
                  <div className="news__image-overlay" />
                  <span className="news__date">{event.date}</span>
                </div>
                <div className="news__content">
                  <h3 className="news__title">{event.title}</h3>
                  <p className="news__desc">{event.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};