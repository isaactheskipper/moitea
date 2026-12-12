import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface LinkButtonProps {
  href: string;
  children: ReactNode;
  variant?: 'green' | 'orange' | 'ivory' | 'outline';
  external?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function LinkButton({
  href,
  children,
  variant = 'green',
  external = false,
  className = '',
  ariaLabel,
}: LinkButtonProps) {
  const Icon = external ? ArrowUpRight : ArrowRight;
  const classNames = `button button--${variant} ${className}`.trim();

  if (!external && href.startsWith('/')) {
    return (
      <Link className={classNames} to={href} aria-label={ariaLabel}>
        <span className="button__label">{children}</span>
        <span className="button__icon" aria-hidden="true"><Icon /></span>
      </Link>
    );
  }

  return (
    <motion.a
      href={href}
      className={classNames}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      aria-label={ariaLabel}
      whileHover={{ y: -2 }}
      whileTap={{ y: 1, scale: 0.99 }}
      transition={{ type: 'spring', stiffness: 420, damping: 26 }}
    >
      <span className="button__label">{children}</span>
      <span className="button__icon" aria-hidden="true"><Icon /></span>
    </motion.a>
  );
}
