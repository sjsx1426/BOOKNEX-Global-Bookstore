import PageIntro from '../components/PageIntro.jsx';
import usePageTitle from '../hooks/usePageTitle.js';

export default function About() {
  usePageTitle('Our story');
  return (
    <section className="page-shell py-16 sm:py-24">
      <PageIntro eyebrow="OUR STORY" title={<>A bookshop for <span className="text-accent">the in-between.</span></>} description="For the quiet moment before the first page, the last chapter you don't want to finish, and every place a story takes you." />
      <div className="mt-12 grid gap-8 border-t border-white/[0.08] pt-8 md:grid-cols-2 md:gap-16">
        <p className="text-base leading-8 text-muted">BOOKNEX is an independent bookstore taking shape around a simple idea: finding a book should feel as meaningful as reading one. We are building a thoughtful home for stories, ideas and beautifully made editions.</p>
        <div className="space-y-5">
          <div className="gold-rule" />
          <p className="font-display text-2xl leading-relaxed text-copy">A little more wonder on every page.</p>
          <p className="text-sm leading-6 text-muted">Our collection and bookstore experience are currently being prepared. We look forward to welcoming you soon.</p>
        </div>
      </div>
    </section>
  );
}
