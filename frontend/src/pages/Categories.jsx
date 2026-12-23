import EmptyState from '../components/EmptyState.jsx';
import PageIntro from '../components/PageIntro.jsx';
import usePageTitle from '../hooks/usePageTitle.js';

export default function Categories() {
  usePageTitle('Categories');
  return (
    <section className="page-shell py-16 sm:py-24">
      <PageIntro eyebrow="FOLLOW YOUR CURIOSITY" title="A world of stories." description="Explore by mood, subject or the places a good book can take you." />
      <div className="mt-12"><EmptyState title="The shelves are taking shape" message="Our reading categories will appear here as the collection comes together." to="/shop" action="Visit the bookshop" /></div>
    </section>
  );
}
