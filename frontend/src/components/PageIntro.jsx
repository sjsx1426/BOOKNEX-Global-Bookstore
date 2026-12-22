export default function PageIntro({ eyebrow, title, description, centered = false }) {
  return (
    <header className={`max-w-3xl ${centered ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
      <h1 className="font-display text-4xl leading-[1.08] tracking-[-0.035em] text-copy sm:text-5xl md:text-6xl">{title}</h1>
      {description && <p className={`mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg ${centered ? 'mx-auto' : ''}`}>{description}</p>}
    </header>
  );
}
