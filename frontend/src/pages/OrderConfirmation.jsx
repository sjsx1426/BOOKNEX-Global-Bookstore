import { Link, useLocation } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle.js';

export default function OrderConfirmation() {
  usePageTitle('Order confirmed');
  const order = useLocation().state?.order;
  return (
    <section className="page-shell flex min-h-[70vh] items-center justify-center py-16 text-center">
      <div><p className="eyebrow mb-5">DEMO PAYMENT CONFIRMED</p><h1 className="font-display text-5xl text-copy">Your next chapter is on its way.</h1>{order && <p className="mt-5 text-muted">Order {order.id} · Demo UPI total ${order.total.toFixed(2)} · No money was transferred</p>}<Link className="mt-8 inline-block rounded-full bg-accent px-6 py-3 text-sm font-bold text-background" to="/orders">View orders</Link></div>
    </section>
  );
}
