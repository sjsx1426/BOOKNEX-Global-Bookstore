import { Link } from 'react-router-dom';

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
  const classes = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors duration-200 ${variants[variant]} ${className}`;

  if (to) {
    return <Link className={classes} to={to} {...props}>{children}</Link>;
  }

  if (href) {
    return <a className={classes} href={href} {...props}>{children}</a>;
  }

  return (
    <button className={classes} type={type} {...props}>
      {children}
    </button>
  );
}
