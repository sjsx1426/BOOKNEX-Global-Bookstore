import { Link } from 'react-router-dom';
import PageIntro from '../components/PageIntro.jsx';
import usePageTitle from '../hooks/usePageTitle.js';

export default function AdminLogin() {
  usePageTitle('Admin sign in');
  return (
    <section className="page-shell flex flex-1 items-center justify-center py-16 sm:py-24">
      <div className="soft-border w-full max-w-lg rounded-2xl bg-card/60 p-7 sm:p-10">
        <PageIntro eyebrow="BOOKNEX · STAFF" title="Administrator access." description="The secure administration portal will be enabled when backend authentication is implemented." centered />
        <p className="mt-8 text-center text-sm text-muted"><Link className="text-accent hover:text-white" to="/">Return to BOOKNEX</Link></p>
      </div>
    </section>
  );
}
