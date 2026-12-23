import { Link } from 'react-router-dom';
import PageIntro from '../components/PageIntro.jsx';
import usePageTitle from '../hooks/usePageTitle.js';

export default function Login() {
  usePageTitle('Sign in');
  return (
    <section className="page-shell flex flex-1 items-center justify-center py-16 sm:py-24">
      <div className="soft-border w-full max-w-lg rounded-2xl bg-card/60 p-7 sm:p-10">
        <PageIntro eyebrow="WELCOME BACK" title="Your reading room." description="Customer accounts will be available when BOOKNEX account services are connected." centered />
        <p className="mt-8 text-center text-sm text-muted">New to BOOKNEX? <Link className="text-accent hover:text-white" to="/register">Create an account</Link></p>
      </div>
    </section>
  );
}
