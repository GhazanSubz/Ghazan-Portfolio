import type { CSSProperties, ElementType, ReactNode } from 'react';
import { useInView } from '../hooks/useInView';

type Props = { children: ReactNode; delay?: number; as?: ElementType; className?: string };

/** Fades + slides children in the first time they scroll into view. */
export default function Reveal({ children, delay = 0, as: Tag = 'div', className = '' }: Props) {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'in' : ''} ${className}`.trim()}
      style={{ '--delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
