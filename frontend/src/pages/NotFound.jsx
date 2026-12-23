import Button from '../components/Button.jsx';
import usePageTitle from '../hooks/usePageTitle.js';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <section className="page-shell flex flex-1 flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow mb-5">404 · PAGE NOT FOUND</p>
      <h1 className="font-display text-5xl text-copy">This page wandered off.</h1>
      <p className="mt-4 text-muted">Let's find your way back to a good story.</p>
      <Button className="mt-7" to="/">Return home</Button>
    </section>
  );
}
