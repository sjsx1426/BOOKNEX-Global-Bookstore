import { Link } from 'react-router-dom';
import PageIntro from '../components/PageIntro.jsx';
import usePageTitle from '../hooks/usePageTitle.js';

export default function Register() {
  usePageTitle('Create account');
  return (
    <section className="page-shell flex flex-1 items-center justify-center py-16 sm:py-24">
      <div className="soft-border w-full max-w-lg rounded-2xl bg-card/60 p-7 sm:p-10">
        <PageIntro eyebrow="JOIN BOOKNEX" title="A world of your own." description="Account registration will be available when BOOKNEX account services are connected." centered />
        <p className="mt-8 text-center text-sm text-muted">Already have an account? <Link className="text-accent hover:text-white" to="/login">Sign in</Link></p>
      </div>
    </section>
  );
}
