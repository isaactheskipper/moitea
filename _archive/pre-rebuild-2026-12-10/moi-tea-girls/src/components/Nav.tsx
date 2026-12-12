import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import './Nav.css';

const navLinks = [
  { href: '#hero', label: 'Home' },
  { href: '#introduction', label: 'About' },
  { href: '#academics', label: 'Academics' },
  { href: '#beyond-classroom', label: 'Student Life' },
  { href: '#facilities', label: 'Facilities' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#admissions', label: 'Admissions' },
  { href: '#news', label: 'News' },
];

const contactItems = [
  { icon: Phone, label: '0722 384 772' },
  { icon: Mail, label: 'moiteag@gmail.com' },
  { icon: MapPin, label: 'Kericho, Kenya' },
];

export const Nav: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="nav" aria-label="Main navigation">
      <div className="nav__container">
        <div className="nav__top">
          {/* Logo / Brand */}
          <div
            className="nav__brand"
            onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setIsOpen(false); }}
            role="button"
            tabIndex={0}
            aria-label="Moi Tea Girls Secondary School — Home"
          >
            <div className="nav__mark">
              <div className="nav__mark-fill" />
              <span className="nav__mark-letter">M</span>
            </div>
            <div className="nav__text">
              <span className="nav__name">MOI TEA</span>
              <span className="nav__sub">Girls Secondary</span>
            </div>
          </div>

          {/* Desktop links */}
          <div className="nav__desktop hidden-mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav__link"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
                <span className="nav__link-underline" />
              </a>
            ))}
            <a
              href="#admissions"
              className="nav__cta"
              onClick={() => setIsOpen(false)}
            >
              Admissions <ArrowRight className="nav__cta-arrow" />
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="nav__toggle visible-mobile"
            onClick={toggleMenu}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <motion.span
              className="nav__toggle-icon"
              animate={isOpen ? { rotate: 90 } : { rotate: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              {isOpen ? <X className="nav__icon" /> : <Menu className="nav__icon" />}
            </motion.span>
          </button>
        </div>

        {/* Mobile panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25 }}
              className="nav__mobile visible-mobile"
            >
              <div className="nav__mobile-header flex items-center justify-between py-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="nav__mark-small">
                    <div className="nav__mark-fill" />
                    <span className="nav__mark-letter">M</span>
                  </div>
                  <span className="nav__name-mobile">MOI TEA</span>
                </div>
                <button
                  className="nav__close"
                  onClick={toggleMenu}
                  aria-label="Close menu"
                >
                  <X className="nav__icon" />
                </button>
              </div>
              <div className="nav__mobile-links py-6">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="nav__mobile-link"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <div className="nav__mobile-contact py-6 border-t border-white/10">
                {contactItems.map(({ icon: Icon, label }) => (
                  <div key={label} className="nav__mobile-contact-item flex items-center gap-4 mb-4">
                    <Icon className="w-5 h-5 text-lime" />
                    <span className="text-sm font-medium text-white/90">{label}</span>
                  </div>
                ))}
                <a
                  href="#admissions"
                  className="nav__mobile-cta block py-3 text-center font-display font-bold text-sm uppercase tracking-wider"
                >
                  Apply for Admission
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Background blur layer */}
      <div className="nav__blur" />
    </nav>
  );
};