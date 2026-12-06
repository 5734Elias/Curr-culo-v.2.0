import React from 'react';
import { clsx } from 'clsx';

/** Propriedades do container `Card` baseado nos 3 níveis de elevação do `DESIGN.md`. */
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Nível de superfície (`informative`, `featured` ou `interactive`). */
  surfaceTier?: 'informative' | 'featured' | 'interactive';
  /** Ativa transição de destaque no hover em dispositivos com ponteiro. */
  hoverEffect?: boolean;
  /** Destaca a borda com halo ciano indicando seleção ativa. */
  activeGlow?: boolean;
}

/** Container de conteúdo em camadas alinhado aos tokens de superfície do sistema. */
export const Card: React.FC<CardProps> = ({
  children,
  className,
  surfaceTier = 'featured',
  hoverEffect = false,
  activeGlow = false,
  ...props
}) => {
  const tierClasses = {
    informative: 'surface-tier-1 rounded-[0.25rem] p-6 relative overflow-hidden text-text-primary',
    featured: 'surface-tier-2 rounded-[0.25rem] p-6 relative overflow-hidden text-text-primary',
    interactive: 'surface-tier-3 rounded-[0.25rem] p-6 relative overflow-hidden text-text-primary',
  };

  return (
    <div
      className={clsx(
        tierClasses[surfaceTier],
        hoverEffect && 'glass-panel-hover cursor-pointer',
        activeGlow && 'border-cyber-blue shadow-[0_0_20px_rgba(0,242,255,0.25)]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  className,
  ...props
}) => {
  return (
    <div className={clsx('pb-4 mb-4 border-b border-outline-variant/60', className)} {...props}>
      {children}
    </div>
  );
};

export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({
  children,
  className,
  ...props
}) => {
  return (
    <h3
      className={clsx('text-lg font-semibold text-text-primary tracking-tight flex items-center gap-2', className)}
      {...props}
    >
      {children}
    </h3>
  );
};

export const CardDescription: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({
  children,
  className,
  ...props
}) => {
  return (
    <p className={clsx('text-xs text-text-muted mt-1 leading-relaxed', className)} {...props}>
      {children}
    </p>
  );
};

export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  className,
  ...props
}) => {
  return <div className={clsx('space-y-4', className)} {...props}>{children}</div>;
};

export const CardFooter: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  className,
  ...props
}) => {
  return (
    <div
      className={clsx('pt-4 mt-6 border-t border-outline-variant/60 flex items-center justify-between gap-4', className)}
      {...props}
    >
      {children}
    </div>
  );
};
