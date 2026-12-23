import { Link } from 'react-router-dom';
import { useRef } from 'react';
import { useSound } from '../context/SoundContext.jsx';

const variants = {
  primary: 'bg-accent text-background hover:bg-[#bca8ff]',
  secondary: 'border border-white/15 bg-white/[0.03] text-copy hover:border-white/30 hover:bg-white/[0.07]',
  quiet: 'text-muted hover:text-copy',
};

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}) {
  const ref = useRef(null);
  const { play } = useSound();

  function move(event) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    event.currentTarget.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
  }

  function reset(event) {
    event.currentTarget.style.transform = '';
  }

  const classes = `ly-button inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-[color,background,border,transform] duration-200 ${variants[variant]} ${className}`;
  const interactionProps = {
    ref,
    onMouseMove: move,
    onMouseLeave: reset,
    onMouseDown: () => play('click'),
  };

  if (to) {
    return <Link className={classes} to={to} {...interactionProps} {...props}>{children}</Link>;
  }

  if (href) {
    return <a className={classes} href={href} {...interactionProps} {...props}>{children}</a>;
  }

  return (
    <button className={classes} type={type} {...interactionProps} {...props}>
      {children}
    </button>
  );
}
