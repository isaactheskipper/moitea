import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import '../styles/gooey-button.css';

interface GooeyButtonProps {
  href: string;
  children: ReactNode;
  variant?: 'green' | 'lime';
  external?: boolean;
  className?: string;
  ariaLabel?: string;
  icon?: 'right' | 'up-right';
}

/**
 * Gooey CTA button.
 *
 * The gooey effect is produced by an SVG filter (feGaussianBlur +
 * feColorMatrix) applied to a wrapping element. A coloured blob sits behind
 * the button text; on hover the blob shifts and merges with the button
 * through the filter, creating a liquid / gooey interaction.
 *
 * The animation is driven purely by CSS transitions so it respects
 * prefers-reduced-motion and does not interfere with focus or click.
 */
export function GooeyButton({
  href,
  children,
  variant = 'green',
  external = false,
  className = '',
  ariaLabel,
  icon = 'right',
}: GooeyButtonProps) {
  const Icon = icon === 'up-right' ? ArrowUpRight : ArrowRight;
  const isInternal = !external && href.startsWith('/');
  const classNames = `gooey-button gooey-button--${variant} ${className}`.trim();

  const filterId = 'gooey-moi-tea';

  return (
    <span className="gooey-wrap" aria-label={ariaLabel}>
      {/* Gooey SVG filter — defines the liquid merge effect. */}
      <svg
        width={0}
        height={0}
        style={{ position: 'absolute' }}
        aria-hidden="true"
      >
        <filter id={filterId} colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation={12} result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
            result="gooey"
          />
          <feComposite in="SourceGraphic" in2="gooey" operator="atop" />
        </filter>
      </svg>

      {isInternal ? (
        <Link className={classNames} to={href} aria-label={ariaLabel}>
          <span className="gooey-button__blob" aria-hidden="true" />
          <span className="gooey-button__label">{children}</span>
          <span className="gooey-button__icon" aria-hidden="true">
            <Icon />
          </span>
        </Link>
      ) : (
        <motion.a
          href={href}
          className={classNames}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          whileHover={{ y: -2 }}
          whileTap={{ y: 1, scale: 0.99 }}
          transition={{ type: 'spring', stiffness: 420, damping: 26 }}
        >
          <span className="gooey-button__blob" aria-hidden="true" />
          <span className="gooey-button__label">{children}</span>
          <span className="gooey-button__icon" aria-hidden="true">
            <Icon />
          </span>
        </motion.a>
      )}
    </span>
  );
}
