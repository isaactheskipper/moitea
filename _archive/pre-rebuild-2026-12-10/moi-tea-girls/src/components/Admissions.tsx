import { motion } from 'framer-motion';
import './Admissions.css';

const requirements = [
  'Official Grade 10 Placement Letter from the Ministry of Education Portal',
  'Grade 9 Assessment Records or Result Slip',
  'Copy of Birth Certificate',
  'Medical and Immunization Documents',
  'School fees as indicated on the admission letter',
  'Specific admission items or uniforms requested by the school',
];

const contacts = [
  { label: 'Phone', value: '0722 384 772', icon: '📞' },
  { label: 'Email', value: 'moiteag@gmail.com', icon: '✉️' },
  { label: 'Postal', value: 'P.O. Box 1222, Kericho 20200', icon: '📮' },
  { label: 'Location', value: 'Belgut, Kericho County', icon: '📍' },
];

export const Admissions: React.FC = () => {
  return (
    <section
      id="admissions"
      className="admissions relative overflow-hidden"
      aria-labelledby="admissions-heading"
    >
      <div className="admissions__shape admissions__shape--tea" />
      <div className="admissions__shape admissions__shape--lime" />

      <div className="container relative z-10">
        <div className="admissions__grid">
          {/* Left: Info */}
          <div className="admissions__info">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="admissions__kicker"
            >
              Join Us
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="admissions__title"
            >
              Admissions Open
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="admissions__subtitle"
            >
              Placement to Moi Tea Girls Senior School is managed by the Ministry
              of Education through the Competency-Based Education (CBE) Senior
              School selection process. Successful candidates are placed based on
              KJSEA results, interests, and career aspirations.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="admissions__requirements"
            >
              <h3 className="admissions__req-title">What to Bring</h3>
              <ul className="admissions__req-list">
                {requirements.map((req, i) => (
                  <li key={i} className="admissions__req-item">
                    <span className="admissions__req-check">✓</span>
                    {req}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="admissions__contact"
            >
              <h3 className="admissions__contact-title">Contact Admissions</h3>
              {contacts.map((contact) => (
                <div
                  key={contact.label}
                  className="admissions__contact-item"
                >
                  <span className="admissions__contact-icon">
                    {contact.icon}
                  </span>
                  <div>
                    <div className="admissions__contact-label">
                      {contact.label}
                    </div>
                    <div className="admissions__contact-value">
                      {contact.value}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Form */}
          <div className="admissions__form-wrap">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="admissions__form-card"
            >
              <div className="admissions__form-kicker">
                Apply Online
              </div>
              <h3 className="admissions__form-title">Admission Inquiry</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert(
                    'Thank you for your inquiry. The school admissions office will contact you shortly.'
                  );
                }}
                className="admissions__form"
              >
                <div className="admissions__form-row">
                  <div className="admissions__form-group">
                    <label className="admissions__form-label">
                      Parent / Guardian Name
                    </label>
                    <input
                      type="text"
                      required
                      className="admissions__form-input"
                      placeholder="Full name"
                    />
                  </div>
                  <div className="admissions__form-group">
                    <label className="admissions__form-label">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      className="admissions__form-input"
                      placeholder="+254 7XX XXX XXX"
                    />
                  </div>
                </div>
                <div className="admissions__form-group">
                  <label className="admissions__form-label">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    className="admissions__form-input"
                    placeholder="you@example.com"
                  />
                </div>
                <div className="admissions__form-group">
                  <label className="admissions__form-label">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    className="admissions__form-textarea"
                    placeholder="Tell us about your admission inquiry..."
                  />
                </div>
                <button
                  type="submit"
                  className="admissions__form-btn"
                >
                  Send Inquiry
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};