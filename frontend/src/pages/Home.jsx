import { Link } from 'react-router-dom';
import Button from '../components/Button.jsx';
import usePageTitle from '../hooks/usePageTitle.js';

const covers = [
  { title: 'THE ART OF', subtitle: 'SLOW LIVING', note: 'A FIELD GUIDE', style: 'cover-one', position: 'mt-10' },
  { title: 'A PLACE', subtitle: 'TO BEGIN', note: 'STORIES & ELSEWHERE', style: 'cover-two', position: 'mt-0' },
  { title: 'WILD', subtitle: 'BOTANICALS', note: 'NOTES FROM THE GARDEN', style: 'cover-three', position: 'mt-16' },
];

function BookCover({ title, subtitle, note, style }) {
  return (
    <div className={`book-cover ${style}`}>
      <span className="relative z-10 text-[0.57rem] font-medium tracking-[0.2em] text-white/70">BOOKNEX · EDITION Nº 01</span>
      <span className="book-ornament" aria-hidden="true" />
      <div className="relative z-10">
        <p className="font-display text-sm tracking-[0.12em] text-white/70">{title}</p>
        <p className="font-display mt-1 text-xl leading-tight text-white">{subtitle}</p>
      </div>
      <span className="relative z-10 text-[0.55rem] tracking-[0.14em] text-white/55">{note}</span>
    </div>
  );
}

export default function Home() {
  usePageTitle('Stories worth keeping');
  return (
    <>
      <section className="page-shell grid flex-1 items-center gap-14 py-16 sm:py-20 lg:grid-cols-[1.03fr_0.97fr] lg:gap-10 lg:py-24">
        <div className="relative z-10">
          <p className="eyebrow mb-6 flex items-center gap-3"><span className="gold-rule" /> AN INDEPENDENT BOOKSHOP, REIMAGINED</p>
          <h1 className="font-display max-w-2xl text-5xl leading-[1.02] tracking-[-0.05em] text-copy sm:text-6xl md:text-7xl">
            Find your next <span className="text-accent">somewhere.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            For the books that stay with you. Discover thoughtful reads, timeless editions and new worlds, carefully brought together.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button to="/shop">Explore the shop <span aria-hidden="true">↗</span></Button>
            <Button to="/about" variant="quiet">A little about us <span aria-hidden="true">→</span></Button>
          </div>
          <div className="mt-12 flex items-center gap-3 border-t border-white/[0.08] pt-5 text-xs text-muted">
            <span className="size-1.5 rounded-full bg-gold" />
            <span>Independent spirit. Stories without borders.</span>
          </div>
        </div>

        <div className="relative mx-auto grid w-full max-w-lg grid-cols-3 items-center gap-3 sm:gap-5" aria-label="A preview of BOOKNEX editorial book-cover designs">
          <div className="pointer-events-none absolute inset-x-5 top-1/4 h-3/5 rounded-full bg-accent/[0.08] blur-3xl" />
          {covers.map((cover) => (
            <div className={`relative ${cover.position}`} key={cover.title}>
              <BookCover {...cover} />
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-white/[0.015]">
        <div className="page-shell grid gap-8 py-9 sm:grid-cols-3 sm:gap-6">
          {[
            ['01', 'Chosen with intention', 'A considered collection, made for curious minds.'],
            ['02', 'Read beyond borders', 'Literature and ideas from every corner of the world.'],
            ['03', 'Made to be kept', 'Beautiful stories deserve a place on your shelf.'],
          ].map(([number, title, body]) => (
            <article className="flex gap-4" key={number}>
              <span className="font-display text-sm text-gold">{number}</span>
              <div>
                <h2 className="text-sm font-medium text-copy">{title}</h2>
                <p className="mt-1.5 text-xs leading-5 text-muted">{body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="page-shell flex flex-col gap-4 py-12 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">The BOOKNEX collection is being thoughtfully curated.</p>
        <Link to="/contact" className="text-sm text-accent transition-colors hover:text-white">Get in touch <span aria-hidden="true">→</span></Link>
      </section>
    </>
  );
}
