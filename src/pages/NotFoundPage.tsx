import { LinkButton } from '../components/LinkButton';

export function NotFoundPage() {
  return (
    <section className="not-found">
      <div className="container not-found__inner">
        <span>404</span>
        <h1>This page is not on the school record.</h1>
        <p>The address may have changed, or the page may no longer exist.</p>
        <LinkButton href="/" variant="green">Return home</LinkButton>
      </div>
    </section>
  );
}
