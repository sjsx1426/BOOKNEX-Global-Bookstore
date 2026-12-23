import EmptyState from '../components/EmptyState.jsx';
import PageIntro from '../components/PageIntro.jsx';
import usePageTitle from '../hooks/usePageTitle.js';

export default function Shop() {
  usePageTitle('Shop');
  return (
    <section className="page-shell py-16 sm:py-24">
      <PageIntro eyebrow="THE COLLECTION" title="The bookshop" description="A considered collection of stories, ideas and beautiful editions is on its way." />
      <div className="mt-12"><EmptyState title="Our shelves are being set" message="We're curating the first BOOKNEX collection. Check back soon to explore the books." to="/categories" action="Browse categories" /></div>
    </section>
  );
}
