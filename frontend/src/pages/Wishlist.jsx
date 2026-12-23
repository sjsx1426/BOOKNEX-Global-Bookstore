import EmptyState from '../components/EmptyState.jsx';
import PageIntro from '../components/PageIntro.jsx';
import usePageTitle from '../hooks/usePageTitle.js';

export default function Wishlist() {
  usePageTitle('Wishlist');
  return (
    <section className="page-shell py-16 sm:py-24">
      <PageIntro eyebrow="YOUR WISHLIST" title="Keep a story close." description="A place to save the books you want to come back to." />
      <div className="mt-12"><EmptyState title="Your wishlist is waiting" message="Saved books will appear here once the BOOKNEX collection is available." /></div>
    </section>
  );
}
