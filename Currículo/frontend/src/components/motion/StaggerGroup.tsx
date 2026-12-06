'use client';

import React from 'react';
import { Reveal } from './Reveal';

interface StaggerGroupProps {
  children: React.ReactNode[];
  staggerMs?: number;
  baseDelayMs?: number;
  className?: string;
}

/**
 * Agrupador de animações em cascata (Client Component).
 * Envolve cada filho em `<Reveal>` com atraso incremental (`staggerMs`).
 */
export const StaggerGroup: React.FC<StaggerGroupProps> = ({
  children,
  staggerMs = 80,
  baseDelayMs = 0,
  className = '',
}) => {
  return (
    <div className={className}>
      {React.Children.map(children, (child, index) => (
        <Reveal key={index} delayMs={baseDelayMs + index * staggerMs}>
          {child}
        </Reveal>
      ))}
    </div>
  );
};
