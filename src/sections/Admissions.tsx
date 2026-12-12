import { ArrowUpRight } from 'lucide-react';
import { LinkButton } from '../components/LinkButton';
import { Reveal } from '../components/Reveal';
import { sources } from '../data/school';
import '../styles/admissions.css';

const steps = [
  {
    number: '01',
    title: 'Choose with purpose',
    text: 'Review CBE pathways, subject combinations and Senior School choices with the learner, family and teachers.',
    link: sources.selection,
    label: 'Use the selection guide',
  },
  {
    number: '02',
    title: 'Check official placement',
    text: 'Placement and transfers are managed through the Ministry of Education and its official channels.',
    link: sources.placement,
    label: 'Open the placement platform',
  },
  {
    number: '03',
    title: 'Confirm joining details',
    text: 'Contact Moi Tea directly for current reporting documents, fees, uniforms and term-specific instructions.',
    link: 'mailto:moiteag@gmail.com?subject=Grade%2010%20joining%20instructions%20enquiry',
    label: 'Email the school',
  },
];

export function Admissions() {
  return (
    <section id="admissions" className="admissions section" aria-labelledby="admissions-title">
      <div className="container">
        <div className="admissions__header">
          <Reveal direction="left">
            <span className="section-kicker">08 · Admissions</span>
            <h2 id="admissions-title" className="section-title">
              Your place starts<br />with <em>placement.</em>
            </h2>
          </Reveal>
          <Reveal className="admissions__intro" direction="right">
            <p className="lead">
              Start with the learner’s strengths, then follow the Ministry of Education’s official Senior School process.
            </p>
            <p>This website does not offer direct placement or claim that admissions are currently open.</p>
            <div className="admissions__actions">
              <LinkButton href={sources.placement} external variant="green">Check placement</LinkButton>
              <LinkButton href="mailto:moiteag@gmail.com?subject=Admissions%20enquiry%20for%20Moi%20Tea%20Girls" variant="outline">Email admissions</LinkButton>
            </div>
          </Reveal>
        </div>

        <div className="admissions__steps">
          {steps.map((step, index) => (
            <Reveal key={step.number} className="admission-step" delay={index * 0.06} amount={0.15}>
              <span className="admission-step__number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <a href={step.link} target={step.link.startsWith('http') ? '_blank' : undefined} rel={step.link.startsWith('http') ? 'noopener noreferrer' : undefined}>
                {step.label}<ArrowUpRight aria-hidden="true" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
