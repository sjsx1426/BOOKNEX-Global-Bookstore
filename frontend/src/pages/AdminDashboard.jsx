import { Link } from 'react-router-dom';
import PageIntro from '../components/PageIntro.jsx';
import usePageTitle from '../hooks/usePageTitle.js';

export default function AdminDashboard() {
  usePageTitle('Admin dashboard');
  return (
    <section className="page-shell py-16 sm:py-24">
      <PageIntro eyebrow="BOOKNEX · ADMIN" title="Store dashboard." description="Store management will be available here when admin authentication and commerce services are implemented." />
      <div className="mt-8 border-t border-white/[0.08] pt-6">
        <Link className="text-sm text-accent transition-colors hover:text-white" to="/admin/login">Go to admin sign in <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
