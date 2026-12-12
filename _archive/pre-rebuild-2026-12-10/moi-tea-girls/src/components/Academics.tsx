import { motion } from 'framer-motion';
import './Academics.css';

const pathways = [
  {
    title: 'STEM',
    subtitle: 'Science, Technology, Engineering & Mathematics',
    description:
      'Core sciences, advanced mathematics, applied sciences, and technical studies including computer studies and media technology.',
    color: 'tea',
  },
  {
    title: 'Social Sciences',
    subtitle: 'Humanities, Business & Languages',
    description:
      'English, Kiswahili, foreign languages, history, geography, religious education, business studies, and economics.',
    color: 'lime',
  },
  {
    title: 'Arts & Sports Science',
    subtitle: 'Creative Arts & Athletic Development',
    description:
      'Visual arts, performing arts, music, creative design, sports science, and media production.',
    color: 'orange',
  },
];

const achievements = [
  { label: 'KCSE 2025 Mean Score', value: '8.66', context: '136 candidates' },
  { label: 'University Transition', value: '93.38%', context: '127 of 136 candidates' },
  { label: 'KCSE 2016 Mean Score', value: '9.78', context: 'Top Extra County schools nationally' },
  { label: 'KCSE 2020', value: 'Best in Kericho', context: 'M.S.S of 9.31506' },
];

export const Academics: React.FC = () => {
  return (
    <section
      id="academics"
      className="academics relative overflow-hidden"
      aria-labelledby="academics-heading"
    >
      <div className="academics__shape academics__shape--tea" />
      <div className="academics__shape academics__shape--lime" />

      <div className="container relative z-10">
        <div className="academics__header text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="academics__kicker"
          >
            Academic Excellence
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="academics__title"
          >
            Pathways to Brilliance
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="academics__subtitle"
          >
            Every girl at Moi Tea follows a structured, competency-based curriculum
            designed to unlock her full potential across three distinct pathways.
          </motion.p>
        </div>

        {/* Pathways — editorial layout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="academics__pathways"
        >
          {pathways.map((pathway) => (
            <div key={pathway.title} className="academics__pathway">
              <div className="academics__pathway-card">
                <div className={`academics__pathway-badge academics__pathway-badge--${pathway.color}`}>
                  {pathway.title}
                </div>
                <h3 className="academics__pathway-title">{pathway.subtitle}</h3>
                <p className="academics__pathway-desc">{pathway.description}</p>
                <div className="academics__pathway-line" />
              </div>
            </div>
          ))}
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="academics__achievements"
        >
          <div className="academics__achievement-grid">
            {achievements.map((ach) => (
              <div key={ach.label} className="academics__achievement">
                <span className="academics__ach-value">{ach.value}</span>
                <span className="academics__ach-label">{ach.label}</span>
                <span className="academics__ach-context">{ach.context}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};