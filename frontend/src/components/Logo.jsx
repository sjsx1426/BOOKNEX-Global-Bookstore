export default function Logo({ compact = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <img
        className={compact ? 'h-9 w-14 object-contain' : 'h-12 w-[8.5rem] object-contain'}
        src="/assets/booknex-comic-logo.png"
        alt="BOOKNEX"
      />
      {!compact && (
        <span className="leading-none">
          <span className="block text-sm font-bold tracking-[0.24em] text-copy">BOOKNEX</span>
          <span className="mt-1 block text-[0.55rem] tracking-[0.32em] text-gold">DISCOVER · READ · EXPERIENCE</span>
        </span>
      )}
    </span>
  );
}
