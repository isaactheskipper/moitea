import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { footerLinks, photographyCredits, sources } from '../data/school';
import { BrandMark } from './BrandMark';
import '../styles/footer.css';

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__wordmark" aria-hidden="true">
          <span>Moi Tea<i className="footer__wordmark-dot">.</i></span>
          <span>Girls</span>
        </div>

        <div className="footer__directory">
          <div className="footer__brand">
            <BrandMark inverse />
            <p>A C1 public girls’ boarding senior school in Belgut, Kericho County, Kenya.</p>
            <a className="footer__top" href="#main-content">Back to top <ArrowUp aria-hidden="true" /></a>
          </div>

          <div className="footer__column">
            <h3>Navigate</h3>
            <ul>
              {footerLinks.map((link) => <li key={link.href}><Link to={link.href}>{link.label}</Link></li>)}
            </ul>
          </div>

          <div className="footer__column">
            <h3>School register</h3>
            <dl>
              <div><dt>KNEC</dt><dd>28512112</dd></div>
              <div><dt>UIC</dt><dd>FLFQ</dd></div>
              <div><dt>Grades</dt><dd>10–12</dd></div>
              <div><dt>Founded</dt><dd>1996</dd></div>
            </dl>
            <a className="footer__register-link" href={sources.profile} target="_blank" rel="noopener noreferrer">
              Public directory <ArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <div className="footer__column">
            <h3>Contact</h3>
            <ul>
              <li><a href="mailto:moiteag@gmail.com">moiteag@gmail.com</a></li>
              <li><a href="tel:+254722384772">+254 722 384 772</a></li>
              <li>P.O. Box 1222, Kericho 20200</li>
              <li>Belgut, Kericho County</li>
            </ul>
          </div>
        </div>

        <div className="footer__photography">
          <p>
            Photography is representative: pictured students and locations are not Moi Tea Girls or its campus. Authentic school images will be used only with permission.
          </p>
          <details>
            <summary>Image sources & licence <ArrowUpRight aria-hidden="true" /></summary>
            <div className="footer__credits">
              {photographyCredits.map((credit) => (
                <a key={credit.href} href={credit.href} target="_blank" rel="noopener noreferrer">{credit.label}</a>
              ))}
              <a href={sources.photoLicense} target="_blank" rel="noopener noreferrer">Pexels licence</a>
            </div>
          </details>
        </div>

        <div className="footer__legal">
          <span>© {currentYear} Moi Tea Girls Senior School</span>
          <span>MT monogram and visual identity are editorial design concepts, not an official school crest.</span>
        </div>
      </div>
    </footer>
  );
}
