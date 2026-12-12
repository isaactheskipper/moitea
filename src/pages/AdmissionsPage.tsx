import { ArrowUpRight } from 'lucide-react';
import { LinkButton } from '../components/LinkButton';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { SourceLink } from '../components/SourceLink';
import { GooeyButton } from '../components/GooeyButton';
import { sources } from '../data/school';

const processSteps = [
  {
    number: '01',
    title: 'Explore the pathways',
    text: 'Review the learner’s interests, strengths and possible Senior School pathway using the Ministry’s official selection resources.',
    href: sources.selection,
    linkLabel: 'Open the selection guide',
  },
  {
    number: '02',
    title: 'Follow official placement',
    text: 'Placement and transfers are administered through Ministry of Education channels. The selection system itself does not handle placements.',
    href: sources.placement,
    linkLabel: 'Check the placement platform',
  },
  {
    number: '03',
    title: 'Confirm with Moi Tea',
    text: 'Ask the school for current subject combinations, reporting documents, fees, uniforms and term-specific joining instructions.',
    href: 'mailto:moiteag@gmail.com?subject=Grade%2010%20joining%20instructions%20for%20Moi%20Tea%20Girls',
    linkLabel: 'Email the school',
  },
] as const;

const documentsToConfirm = [
  'Placement letter',
  'Grade 9 assessment records or result slip',
  'Birth certificate copy',
  'Medical and immunisation documents',
  'School-specific joining items',
] as const;

export function AdmissionsPage() {
  return (
    <>
      <PageHero
        context="Admissions"
        index="05"
        variant="split"
        title={<>Begin with the<br /><em>official process.</em></>}
        intro="Admission to Senior School follows Ministry of Education selection and placement guidance. This website helps families start, then directs them to the school for current joining details."
        tone="orange"
        action={
          <div className="page-hero__actions">
            <LinkButton href="mailto:moiteag@gmail.com?subject=Admissions%20enquiry%20for%20Moi%20Tea%20Girls" variant="green">Email admissions</LinkButton>
            <LinkButton href={sources.placement} external variant="outline">Check placement</LinkButton>
          </div>
        }
      />

      <section className="page-section admissions-process" aria-labelledby="process-title">
        <div className="container">
          <Reveal className="admissions-process__header" direction="left">
            <span className="editorial-label">Admission process</span>
            <h2 id="process-title" className="page-title">Three steps, in the<br /><em>right order.</em></h2>
            <p>Moi Tea Girls does not accept direct online applications or promise a place through this website.</p>
          </Reveal>
          <div className="admissions-process__steps">
            {processSteps.map((step, index) => (
              <Reveal key={step.number} className="admission-process-step" delay={index * 0.06} amount={0.12}>
                <span className="admission-process-step__number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                <a href={step.href} target={step.href.startsWith('http') ? '_blank' : undefined} rel={step.href.startsWith('http') ? 'noopener noreferrer' : undefined}>
                  {step.linkLabel} <ArrowUpRight aria-hidden="true" />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section admissions-documents" aria-labelledby="documents-title">
        <div className="container admissions-documents__grid">
          <Reveal className="admissions-documents__copy" direction="right">
            <span className="editorial-label">Application requirements</span>
            <h2 id="documents-title" className="page-title">What to ask about<br /><em>before you arrive.</em></h2>
            <p className="lead">A third-party school directory lists the documents below as typical reporting requirements. Requirements may change, so confirm the current checklist with Moi Tea.</p>
            <p>These are not presented as a guaranteed or complete admissions checklist.</p>
            <SourceLink href={sources.history}>Review the published school guide</SourceLink>
          </Reveal>
          <Reveal className="admissions-documents__list" direction="left" delay={0.08}>
            <span>Typical documents to confirm</span>
            <ol>
              {documentsToConfirm.map((document, index) => (
                <li key={document}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{document}</strong>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="page-section admissions-parent" aria-labelledby="parent-title">
        <div className="container">
          <Reveal className="admissions-parent__header" direction="left">
            <span className="editorial-label">For parents & guardians</span>
            <h2 id="parent-title" className="page-title">The details that make<br /><em>the transition smoother.</em></h2>
          </Reveal>
          <div className="admissions-parent__grid">
            <Reveal direction="right" amount={0.12}>
              <details>
                <summary>Which subject combinations are available?</summary>
                <p>Moi Tea’s C1 directory entry includes STEM, Social Sciences and Arts & Sports. Current combinations within each pathway should be confirmed directly with the school.</p>
              </details>
            </Reveal>
            <Reveal direction="right" delay={0.05} amount={0.12}>
              <details>
                <summary>What are the current fees and deadlines?</summary>
                <p>No verified current fee structure or admissions deadline was available when this page was prepared. Ask the school for the latest term-specific information.</p>
              </details>
            </Reveal>
            <Reveal direction="right" delay={0.1} amount={0.12}>
              <details>
                <summary>What should we know about boarding?</summary>
                <p>The school is publicly listed as boarding. KTGA reported a 192-place students’ dormitory commissioned in July 2026. Ask for current arrival, departure and daily arrangements.</p>
              </details>
            </Reveal>
            <Reveal direction="right" delay={0.15} amount={0.12}>
              <details>
                <summary>Can the website accept my application?</summary>
                <p>No. This site does not process applications or collect personal data. The enquiry form opens a draft email in your own mail application for you to review and send.</p>
              </details>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="page-section admissions-cta" aria-labelledby="admissions-cta-title">
        <div className="container admissions-cta__inner">
          <Reveal direction="right">
            <span className="editorial-label">Start the conversation</span>
            <h2 id="admissions-cta-title">Ask for the current<br /><em>joining guide.</em></h2>
            <p>Contact the school for subject combinations, documents, fees, uniforms and term dates.</p>
          </Reveal>
          <Reveal className="admissions-cta__actions" direction="left" delay={0.08}>
            <GooeyButton
              href="mailto:moiteag@gmail.com?subject=Grade%2010%20joining%20instructions%20for%20Moi%20Tea%20Girls"
              variant="green"
              aria-label="Email Moi Tea Girls"
            >
              Email Moi Tea Girls
            </GooeyButton>
            <LinkButton href={sources.placement} external variant="outline">Open placement platform</LinkButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}
