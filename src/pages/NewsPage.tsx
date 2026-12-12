import { ArrowUpRight } from 'lucide-react';
import { LinkButton } from '../components/LinkButton';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { SourceLink } from '../components/SourceLink';
import { newsItems, sources } from '../data/school';

export function NewsPage() {
  const [featured, ...remaining] = newsItems;

  return (
    <>
      <PageHero
        context="News & events"
        index="04"
        variant="poster"
        title={<>The school,<br /><em>in the record.</em></>}
        intro="Documented developments from Moi Tea Girls and its education community, with publication dates, categories and direct links to the original reporting."
        tone="charcoal"
        action={<LinkButton href="#latest" variant="orange">Read the latest</LinkButton>}
      />

      <section id="latest" className="page-section news-page__featured" aria-labelledby="featured-news-title">
        <div className="container">
          <Reveal className="news-page__section-label" direction="none">
            <span>Featured story</span>
            <time>{featured.date}</time>
          </Reveal>
          <Reveal className="featured-story" direction="right" amount={0.12}>
            <div className="featured-story__index" aria-hidden="true">01</div>
            <div className="featured-story__content">
              <span className="editorial-label">{featured.category}</span>
              <h2 id="featured-news-title">{featured.title}</h2>
              <p>{featured.summary}</p>
              <SourceLink href={featured.source}>{featured.sourceLabel}</SourceLink>
            </div>
            <div className="featured-story__graphic" aria-hidden="true">
              <span>MT</span>
              <i />
              <i />
              <i />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="page-section news-page__archive" aria-labelledby="archive-title">
        <div className="container news-page__archive-grid">
          <Reveal className="news-page__archive-heading" direction="left">
            <span className="editorial-label">News archive</span>
            <h2 id="archive-title" className="page-title">Recent notes from<br /><em>the school record.</em></h2>
            <p>Every item below points to public reporting. No unpublished school announcement is presented as fact.</p>
          </Reveal>
          <div className="news-page__list">
            {remaining.map((item, index) => (
              <Reveal key={item.title} className="news-page__item" delay={index * 0.05} amount={0.12}>
                <div className="news-page__item-meta">
                  <time>{item.date}</time>
                  <span>{item.category}</span>
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <SourceLink href={item.source}>{item.sourceLabel}</SourceLink>
                </div>
                <ArrowUpRight className="news-page__item-arrow" aria-hidden="true" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section news-page__events" aria-labelledby="events-title">
        <div className="container news-page__events-grid">
          <Reveal direction="left">
            <span className="editorial-label">Announcements & events</span>
            <h2 id="events-title" className="page-title">What is coming<br /><em>up next.</em></h2>
          </Reveal>
          <Reveal className="news-page__events-copy" direction="right" delay={0.08}>
            <div className="news-page__events-notice">
              <span>Calendar status</span>
              <h3>No school-published event calendar is currently available on this website.</h3>
              <p>Term dates, school assemblies, visits and other events should be confirmed directly with Moi Tea Girls. The school can also share current information about the 2026 CEMASTEA programme and boarding developments.</p>
              <LinkButton href="mailto:moiteag@gmail.com?subject=Current%20events%20and%20school%20announcements" variant="green">
                Ask about current events
              </LinkButton>
            </div>
            <a className="news-page__source" href={sources.profile} target="_blank" rel="noopener noreferrer">
              View the public school profile <ArrowUpRight aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
