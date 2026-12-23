import PageIntro from '../components/PageIntro.jsx';
import usePageTitle from '../hooks/usePageTitle.js';

export default function Contact() {
  usePageTitle('Contact');
  return (
    <section className="page-shell py-16 sm:py-24">
      <PageIntro eyebrow="SAY HELLO" title="The next chapter starts here." description="BOOKNEX is taking shape. We look forward to sharing more about the shop and collection soon." />
      <div className="mt-12 max-w-2xl border-t border-white/[0.08] pt-8">
        <h2 className="font-display text-2xl text-copy">For now, thank you for stopping by.</h2>
        <p className="mt-3 text-sm leading-6 text-muted">The BOOKNEX contact team will be available as we get closer to opening.</p>
      </div>
    </section>
  );
}
