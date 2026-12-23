import Footer from './Footer.jsx';
import Navbar from './Navbar.jsx';
import SoundControl from './SoundControl.jsx';

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="fixed left-0 top-0 z-[80] h-[2px] w-full bg-white/[0.04]" aria-hidden="true">
        <div id="scroll-progress" className="h-full origin-left scale-x-0 bg-gradient-to-r from-accent to-gold" />
      </div>
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-background transition-transform focus:translate-y-0"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex flex-1 flex-col">{children}</main>
      <Footer />
      <SoundControl />
    </div>
  );
}
