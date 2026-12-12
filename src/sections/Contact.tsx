import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Reveal } from '../components/Reveal';
import '../styles/contact.css';

export function Contact() {
  const [status, setStatus] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '');
    const email = String(data.get('email') || '');
    const topic = String(data.get('topic') || 'General enquiry');
    const message = String(data.get('message') || '');
    const subject = encodeURIComponent(`${topic} — ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}\n\nDrafted on the Moi Tea Girls website.`);
    setStatus('Your email app has been asked to open a drafted message. Review and send it to complete your enquiry.');
    window.location.href = `mailto:moiteag@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="contact section" aria-labelledby="contact-title">
      <div className="container contact__layout">
        <Reveal className="contact__details" direction="right">
          <span className="section-kicker">10 · Contact</span>
          <h2 id="contact-title" className="editorial-title">
            Let’s talk about<br /><em>her next step.</em>
          </h2>
          <p className="lead">For admissions, joining instructions and current school information, contact Moi Tea directly.</p>

          <address className="contact__address">
            <a href="mailto:moiteag@gmail.com">
              <Mail aria-hidden="true" />
              <span><small>Email</small>moiteag@gmail.com</span>
            </a>
            <a href="tel:+254722384772">
              <Phone aria-hidden="true" />
              <span><small>Telephone</small>+254 722 384 772</span>
            </a>
            <a href="https://www.openstreetmap.org/search?query=Moi%20Tea%20Girls%20Secondary%20School%20Kericho" target="_blank" rel="noopener noreferrer">
              <MapPin aria-hidden="true" />
              <span><small>See the area</small>Belgut, Kericho County, Kenya</span>
            </a>
          </address>
          <p className="contact__postal">P.O. Box 1222 · Kericho 20200</p>
        </Reveal>

        <Reveal className="contact__form-wrap" direction="left" delay={0.08}>
          <div className="contact__form-heading">
            <span>Write to the school</span>
            <p>This form drafts an email in your own mail app. Nothing is stored or submitted by this website.</p>
          </div>
          <form className="contact-form" onSubmit={handleSubmit} onChange={() => status && setStatus('')}>
            <div className="contact-form__field">
              <label htmlFor="contact-name">Parent / guardian name</label>
              <input id="contact-name" name="name" type="text" autoComplete="name" required placeholder="Full name" />
            </div>
            <div className="contact-form__field">
              <label htmlFor="contact-email">Your email address</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
            </div>
            <div className="contact-form__field">
              <label htmlFor="contact-topic">Enquiry topic</label>
              <select id="contact-topic" name="topic" defaultValue="Admissions enquiry">
                <option>Admissions enquiry</option>
                <option>Joining instructions</option>
                <option>Student life and boarding</option>
                <option>General enquiry</option>
              </select>
            </div>
            <div className="contact-form__field">
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" rows={4} required placeholder="Write your question for the school" />
            </div>
            <motion.button
              className="contact-form__submit"
              type="submit"
              whileHover={{ y: -2 }}
              whileTap={{ y: 1 }}
            >
              <span>Draft enquiry email</span><Send aria-hidden="true" />
            </motion.button>
            <p className="contact-form__status" role="status" aria-live="polite">{status}</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
