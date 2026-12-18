import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './Buttons.css';

export function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  showArrow = false,
  className = '',
  ...props
}) {
  const classes = `cx-btn cx-btn-${variant} cx-btn-${size} ${className}`.trim();

  const content = (
    <>
      <span>{children}</span>
      {showArrow && <ArrowRight size={16} className="cx-btn-arrow" aria-hidden="true" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}
