import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";

const variants = {
  primary:
    "bg-brand-800 text-white hover:bg-brand-900 focus-visible:outline-brand-800 shadow-sm",
  gold: "bg-gold-400 text-brand-950 hover:bg-gold-300 focus-visible:outline-gold-400 shadow-sm",
  outline:
    "border-2 border-brand-800 text-brand-800 hover:bg-brand-800 hover:text-white focus-visible:outline-brand-800",
  light:
    "bg-white text-brand-800 hover:bg-brand-50 focus-visible:outline-white shadow-sm",
  "outline-light":
    "border-2 border-white/80 text-white hover:bg-white hover:text-brand-900 focus-visible:outline-white",
  success:
    "bg-green-700 text-white hover:bg-green-800 focus-visible:outline-green-700 shadow-sm",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-base",
  lg: "px-7 py-3.5 text-base sm:text-lg",
};

/**
 * One button style for the whole site.
 * - `to`   → internal route (react-router Link, supports "#hash")
 * - `href` → external URL, opens in a new tab
 * - neither → regular <button>
 */
export default function Button({
  to,
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${variants[variant]} ${sizes[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        {children}
        <ExternalLink className="h-4 w-4 opacity-80" aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
