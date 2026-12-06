import React from 'react';
import { clsx } from 'clsx';
import { Badge } from './Badge';

/** Propriedades do cabeçalho padrão de seções (`SectionHeader`). */
export interface SectionHeaderProps {
  /** Rótulo técnico exibido na badge superior. */
  badge: string;
  /** Título principal da seção. */
  title: string;
  /** Descrição introdutória opcional da seção. */
  description?: string;
  /** Classes CSS adicionais para o container. */
  className?: string;
}

/** Cabeçalho padronizado de seção com badge técnica, título e descrição opcional. */
export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  description,
  className,
}) => {
  return (
    <div className={clsx('space-y-2 mb-10', className)}>
      <Badge variant="cyber" size="sm">
        [ {badge} ]
      </Badge>
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
        {title}
      </h2>
      {description && (
        <p className="text-sm text-text-muted max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};
