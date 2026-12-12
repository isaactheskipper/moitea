import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import '../styles/contact.css';

export function ContactPage() {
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
    <>
      <PageHero
        context="Contact"
        index="07"
        variant="compact"
        title={<>Let’s talk about<br /><em>her next step.</em></>}
        intro="For admissions, joining instructions, current school information and enquiries about student life, contact Moi Tea Girls directly using the published details."
        tone="green"
      />

      <section className="page-section contact-page" aria-labelledby="contact-page-title">
        <div className="container contact-page__grid">
          <Reveal className="contact-page__details" direction="right">
            <span className="editorial-label">Contact the school</span>
            <h2 id="contact-page-title" className="page-title">Start with a clear<br /><em>question.</em></h2>
            <p className="lead">Whether you are a family exploring Senior School or a visitor seeking current information, a direct message is the right starting point.</p>

            <address className="contact-page__address">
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
            <p className="contact-page__postal">Postal address: P.O. Box 1222, Kericho 20200</p>
            <p className="contact-page__verification">Contact details are published by third-party school directories. Please confirm time-sensitive arrangements directly with the school.</p>
          </Reveal>

          <Reveal className="contact-page__form-wrap" direction="left" delay={0.08}>
            <div className="contact-page__form-heading">
              <div>
                <span>Write to the school</span>
                <p>Your enquiry opens as a draft in your own email application.</p>
              </div>
              <strong>MT</strong>
            </div>
            <form className="contact-form" onSubmit={handleSubmit} onChange={() => status && setStatus('')}>
              <div className="contact-form__field">
                <label htmlFor="page-contact-name">Parent / guardian name</label>
                <input id="page-contact-name" name="name" type="text" autoComplete="name" required placeholder="Full name" />
              </div>
              <div className="contact-form__field">
                <label htmlFor="page-contact-email">Your email address</label>
                <input id="page-contact-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
              </div>
              <div className="contact-form__field">
                <label htmlFor="page-contact-topic">Enquiry topic</label>
                <select id="page-contact-topic" name="topic" defaultValue="Admissions enquiry">
                  <option>Admissions enquiry</option>
                  <option>Joining instructions</option>
                  <option>Student life and boarding</option>
                  <option>Current events and news</option>
                  <option>General enquiry</option>
                </select>
              </div>
              <div className="contact-form__field">
                <label htmlFor="page-contact-message">Message</label>
                <textarea id="page-contact-message" name="message" rows={5} required placeholder="Write your question for the school" />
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
              <p className="contact-form__privacy">This website does not store or submit the information in this form.</p>
            </form>
          </Reveal>
        </div>
      </section>

      <section className="page-section contact-page__location" aria-labelledby="location-title">
        <div className="container contact-page__location-grid">
          <Reveal direction="left">
            <span className="editorial-label">Location</span>
            <h2 id="location-title" className="page-title">In the heart of<br /><em>tea country.</em></h2>
            <p>Moi Tea Girls is in Belgut, Kericho County, in Kenya’s Rift Valley. Published school guidance places the school approximately 13 km from Kericho town; the route should be confirmed before travelling.</p>
          </Reveal>
          <Reveal className="contact-page__map-card" direction="right" delay={0.08}>
            <div className="contact-page__map-pattern" aria-hidden="true">
              <i /><i /><i /><i /><i />
            </div>
            <span>Belgut</span>
            <strong>Kericho County<br />Rift Valley, Kenya</strong>
            <a href="https://www.openstreetmap.org/search?query=Moi%20Tea%20Girls%20Secondary%20School%20Kericho" target="_blank" rel="noopener noreferrer">
              See the area on OpenStreetMap
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
