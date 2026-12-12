export const Footer: React.FC = () => {
  const footerLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#introduction' },
    { label: 'Academics', href: '#academics' },
    { label: 'Student Life', href: '#beyond-classroom' },
    { label: 'Facilities', href: '#facilities' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Admissions', href: '#admissions' },
    { label: 'News', href: '#news' },
  ];

  const socialLinks = [
    { label: 'Facebook', href: 'https://www.facebook.com/pages/Moi-Tea-Girls-Secondary-Sch/195455077150589', icon: 'F' },
    { label: 'Instagram', href: 'https://www.instagram.com/explore/locations/352369272068806/moi-tea-girls-secondary-school/', icon: 'I' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@moistylestv', icon: 'T' },
  ];

  return (
    <footer className="footer" aria-label="Footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__mark">
              <div className="footer__mark-fill" />
              <span className="footer__mark-letter">M</span>
            </div>
            <div className="footer__text">
              <span className="footer__name">MOI TEA</span>
              <span className="footer__sub">Girls Secondary</span>
            </div>
            <p className="footer__desc">
              A C1 public girls&rsquo; boarding school in Kericho County, Kenya.
              Founded in 1996 by the Kenya Tea Growers Association. Raising girls
              to excel.
            </p>
            <div className="footer__socials">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="footer__links">
            <h4 className="footer__heading">Quick Links</h4>
            <ul className="footer__link-list">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="footer__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__contact">
            <h4 className="footer__heading">Contact Us</h4>
            <ul className="footer__contact-list">
              <li className="footer__contact-item">
                <span className="footer__contact-icon">📞</span>
                <span>0722 384 772</span>
              </li>
              <li className="footer__contact-item">
                <span className="footer__contact-icon">✉️</span>
                <span>moiteag@gmail.com</span>
              </li>
              <li className="footer__contact-item">
                <span className="footer__contact-icon">📮</span>
                <span>P.O. Box 1222, Kericho 20200</span>
              </li>
              <li className="footer__contact-item">
                <span className="footer__contact-icon">📍</span>
                <span>Belgut, Kericho County, Kenya</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © {new Date().getFullYear()} Moi Tea Girls Secondary School. All rights reserved.
          </p>
          <p className="footer__note">
            Photography used is representative imagery. Authentic school photography
            to be replaced when provided by the institution.
          </p>
        </div>
      </div>
    </footer>
  );
};