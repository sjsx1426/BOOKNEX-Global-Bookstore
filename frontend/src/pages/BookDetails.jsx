import { Link, useParams } from 'react-router-dom';
import Button from '../components/Button.jsx';
import usePageTitle from '../hooks/usePageTitle.js';

export default function BookDetails() {
  const { slug } = useParams();
  usePageTitle('Book Details');

  return (
    <section className="page-shell py-16 sm:py-24">
      <p className="eyebrow mb-5">BOOK DETAILS</p>
      <h1 className="font-display text-4xl text-copy sm:text-5xl">A story, soon.</h1>
      <p className="mt-5 max-w-xl text-base leading-7 text-muted">
        There isn't a published listing for <span className="text-copy">{slug?.replaceAll('-', ' ')}</span> yet. Book details will appear when the BOOKNEX collection is available.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button to="/shop">Browse the shop</Button>
        <Link className="inline-flex min-h-11 items-center px-4 text-sm text-muted transition-colors hover:text-copy" to="/categories">Explore categories</Link>
      </div>
    </section>
  );
}
