import { motion } from 'framer-motion';
import './Achievements.css';

const milestones = [
  {
    year: '2016',
    title: 'Top National Performance',
    description:
      'Mean score of 9.78; among the leading Extra County schools nationally in KCSE.',
    value: '9.78',
    label: 'Mean Score',
  },
  {
    year: '2018',
    title: 'Best in Kericho County',
    description:
      'Performance index of 73.962, emerging as the top school in Kericho County.',
    value: '73.962',
    label: 'Performance Index',
  },
  {
    year: '2020',
    title: 'County KCSE Champions',
    description:
      'Best school in Kericho County with M.S.S of 9.31506.',
    value: '9.31',
    label: 'M.S.S',
  },
  {
    year: '2025',
    title: 'University Transition',
    description:
      '93.38% of 136 candidates qualified for university entry (C+ and above).',
    value: '93.38%',
    label: 'University Entry',
  },
  {
    year: '2025',
    title: 'Top Grades',
    description:
      '3 A grades, 12 A-minuses, 19 B-pluses, and 43 B grades.',
    value: '3 A',
    label: 'Top Grade',
  },
  {
    year: '2026',
    title: 'AI Teacher Training Host',
    description:
      'Hosted CEMASTEA AI-in-education training for 120 Senior School teachers.',
    value: '120',
    label: 'Teachers Trained',
  },
];

export const Achievements: React.FC = () => {
  return (
    <section
      id="achievements"
      className="achievements relative overflow-hidden"
      aria-labelledby="achievements-heading"
    >
      <div className="achievements__shape achievements__shape--tea" />
      <div className="achievements__shape achievements__shape--lime" />

      <div className="container relative z-10">
        <div className="achievements__header text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="achievements__kicker"
          >
            School Achievements
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="achievements__title"
          >
            A Record of Excellence
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="achievements__subtitle"
          >
            From KCSE triumphs to county leadership, Moi Tea Girls continues to set
            the standard for academic achievement in Kericho and beyond.
          </motion.p>
        </div>

        {/* Editorial timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="achievements__timeline"
        >
          {milestones.map((milestone, i) => (
            <div
              key={`${milestone.year}-${i}`}
              className="achievements__milestone"
            >
              <div className="achievements__milestone-card">
                <div className="achievements__year">{milestone.year}</div>
                <h3 className="achievements__milestone-title">
                  {milestone.title}
                </h3>
                <div className="achievements__stat">
                  <span className="achievements__stat-value">
                    {milestone.value}
                  </span>
                  <span className="achievements__stat-label">
                    {milestone.label}
                  </span>
                </div>
                <p className="achievements__milestone-desc">
                  {milestone.description}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};