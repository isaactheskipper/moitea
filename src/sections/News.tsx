import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { SourceLink } from '../components/SourceLink';
import { newsItems } from '../data/school';
import '../styles/news.css';

export function News() {
  return (
    <section id="news" className="news section" aria-labelledby="news-title">
      <div className="container">
        <div className="news__header">
          <Reveal direction="left">
            <span className="section-kicker">09 · News & events</span>
            <h2 id="news-title" className="section-title">News & notes</h2>
          </Reveal>
          <Reveal className="news__intro" direction="right">
            <p>Documented developments from Moi Tea and its education community, with the original reporting one click away.</p>
            <Link className="news__page-link" to="/news">Read the full news page <ArrowUpRight aria-hidden="true" /></Link>
          </Reveal>
        </div>

        <div className="news__list">
          {newsItems.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05} amount={0.12}>
              <article className="news-item">
                <div className="news-item__meta">
                  <time>{item.date}</time>
                  <span>{item.category}</span>
                </div>
                <div className="news-item__content">
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                </div>
                <SourceLink href={item.source}>{item.sourceLabel}</SourceLink>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
