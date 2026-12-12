import { useEffect, useRef, useState } from 'react';

interface CountUpProps {
  /** The final numeric value to count up to. */
  value: number;
  /** Optional prefix displayed before the number (e.g. "$", "KSh "). */
  prefix?: string;
  /** Optional suffix displayed after the number (e.g. "%", "+", " places"). */
  suffix?: string;
  /** Animation duration in seconds. Default 1.8. */
  duration?: number;
  /** Optional thousands separator. Default ",". */
  delimiter?: string;
  /** Optional fixed decimal places. Auto-detected from value when omitted. */
  decimals?: number;
  /** CSS class name applied to the root element. */
  className?: string;
}

export function CountUp({
  value,
  prefix = '',
  suffix = '',
  duration = 1.8,
  delimiter = ',',
  decimals: propDecimals,
  className = '',
}: CountUpProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Auto-detect decimal places from the target value so original formatting is preserved.
  const detectedDecimals =
    propDecimals ?? (value % 1 !== 0 ? value.toString().split('.')[1]?.length ?? 0 : 0);

  // Format a number preserving its original formatting characteristics.
  const format = (num: number): string => {
    const parts = num.toFixed(detectedDecimals).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, delimiter);
    return `${prefix}${parts.join('.')}${suffix}`;
  };

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (!entry.isIntersecting || entry.intersectionRatio < 0.2) return;
        if (hasAnimated) return;

        const start = performance.now();
        const end = start + duration * 1000;
        const target = value;

        const step = (now: number) => {
          const progress = Math.min((now - start) / (end - start), 1);
          // Ease-out cubic for a natural deceleration into the final value.
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplayValue(target * eased);
          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            setDisplayValue(target);
            setHasAnimated(true);
          }
        };

        if (reduceMotion) {
          setDisplayValue(target);
          setHasAnimated(true);
        } else {
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -10% 0px' },
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, duration, detectedDecimals, prefix, suffix, delimiter, hasAnimated, reduceMotion]);

  return (
    <span
      ref={ref}
      className={className}
      style={{ display: 'inline-block', font: 'inherit' }}
    >
      {format(displayValue)}
    </span>
  );
}
