import { ArrowUpRight } from 'lucide-react';

interface SourceLinkProps {
  href: string;
  children: string;
  className?: string;
}

export function SourceLink({ href, children, className = '' }: SourceLinkProps) {
  return (
    <a className={`source-link ${className}`} href={href} target="_blank" rel="noopener noreferrer">
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" />
    </a>
  );
}
