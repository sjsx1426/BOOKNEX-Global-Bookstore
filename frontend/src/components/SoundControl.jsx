import { useSound } from '../context/SoundContext.jsx';

export default function SoundControl() {
  const { enabled, enable, disable, volume, setVolume } = useSound();

  return (
    <div className="sound-control fixed bottom-5 right-5 z-[70] flex items-center gap-2 rounded-full border border-white/10 bg-[#0b0c12]/95 p-2 pl-3 shadow-[0_16px_50px_rgba(0,0,0,.35)] backdrop-blur-xl">
      <button
        type="button"
        onClick={() => enabled ? disable() : enable()}
        className="grid size-8 place-items-center rounded-full text-sm text-gold"
        aria-label={enabled ? 'Mute interface sound' : 'Enable interface sound'}
      >
        {enabled ? '◉' : '○'}
      </button>
      {enabled && (
        <input
          type="range"
          min="0.05"
          max="0.55"
          step="0.05"
          value={volume}
          onChange={(event) => setVolume(Number(event.target.value))}
          aria-label="Interface sound volume"
          className="mr-1 h-1 w-16 accent-[#d4af37]"
        />
      )}
    </div>
  );
}
