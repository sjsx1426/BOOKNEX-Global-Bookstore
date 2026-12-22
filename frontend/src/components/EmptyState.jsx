import Button from './Button.jsx';

export default function EmptyState({ title, message, to = '/shop', action = 'Explore the shop' }) {
  return (
    <section className="soft-border rounded-2xl bg-card/60 px-6 py-12 text-center sm:px-10" aria-label={title}>
      <span className="mx-auto mb-5 grid size-12 place-items-center rounded-full border border-accent/20 bg-accent/[0.07] text-xl text-accent" aria-hidden="true">✳</span>
      <h2 className="font-display text-2xl text-copy">{title}</h2>
      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">{message}</p>
      <Button className="mt-6" to={to}>{action}</Button>
    </section>
  );
}
