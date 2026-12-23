import EmptyState from '../components/EmptyState.jsx';
import PageIntro from '../components/PageIntro.jsx';
import usePageTitle from '../hooks/usePageTitle.js';

export default function Cart() {
  usePageTitle('Bag');
  return (
    <section className="page-shell py-16 sm:py-24">
      <PageIntro eyebrow="YOUR BAG" title="Room for a good story." description="Your bag will hold your selected books once the BOOKNEX collection is available." />
      <div className="mt-12"><EmptyState title="Your bag is empty" message="There aren't any books to add just yet. The collection is being curated." /></div>
    </section>
  );
}
