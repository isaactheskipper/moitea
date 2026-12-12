import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navLinks } from '../data/school';
import { BrandMark } from './BrandMark';
import { LinkButton } from './LinkButton';
import '../styles/header.css';

const mobileLinks = [...navLinks, { label: 'Admissions', href: '/admissions' }] as const;

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const hasInverseHeader = ['/academics', '/student-life', '/news', '/contact'].includes(location.pathname);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1180px)');
    const onChange = () => {
      if (media.matches) setIsOpen(false);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      panelRef.current?.querySelector<HTMLButtonElement>('button')?.focus();
    }, 80);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className={`site-header ${isScrolled ? 'is-scrolled' : ''} ${isOpen ? 'menu-is-open' : ''} ${hasInverseHeader ? 'has-inverse-header' : ''}`}>
      <div className="site-header__inner">
        <Link className="site-header__brand" to="/" onClick={closeMenu} aria-label="Moi Tea Girls Senior School home">
          <BrandMark inverse={isOpen} />
        </Link>

        <nav className="site-header__desktop" aria-label="Primary navigation">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <NavLink
                  to={link.href}
                  end={link.href === '/'}
                  className={({ isActive }) => isActive ? 'is-active' : ''}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <LinkButton href="/admissions" variant="green" className="site-header__cta">
            Admissions
          </LinkButton>
        </nav>

        <button
          ref={toggleRef}
          className="site-header__toggle"
          type="button"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span>{isOpen ? 'Close' : 'Menu'}</span>
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={panelRef}
            id="mobile-navigation"
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="mobile-menu__top">
              <span>Navigate Moi Tea</span>
              <button type="button" onClick={closeMenu} aria-label="Close navigation menu">
                <X aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile navigation">
              <ul className="mobile-menu__links">
                {mobileLinks.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + index * 0.05 }}
                  >
                    <NavLink to={link.href} end={link.href === '/'} onClick={closeMenu}>
                      <span>0{index + 1}</span>
                      {link.label}
                      <ArrowUpRight aria-hidden="true" />
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="mobile-menu__contact">
              <div>
                <span>Admissions & placement</span>
                <Link to="/admissions" onClick={closeMenu}>Start here <ArrowUpRight aria-hidden="true" /></Link>
              </div>
              <div>
                <span>Contact the school</span>
                <a href="mailto:moiteag@gmail.com">moiteag@gmail.com</a>
                <a href="tel:+254722384772">+254 722 384 772</a>
              </div>
            </div>
            <p className="mobile-menu__note">Kericho County, Kenya · Founded 1996</p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
