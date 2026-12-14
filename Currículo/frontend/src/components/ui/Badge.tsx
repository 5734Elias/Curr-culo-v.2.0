import React from 'react';
import { clsx } from 'clsx';
import { CourseCategory } from '@/schemas/content';

/** Propriedades do componente `Badge`. */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Variante visual quando `category` não é informado. */
  variant?: 'cyber' | 'indigo' | 'outline' | 'category';
  /** Categoria técnica usada para aplicar paleta semântica específica. */
  category?: CourseCategory;
  /** Tamanho tipográfico e espaçamento da tag. */
  size?: 'sm' | 'md';
}

/** Etiqueta visual reutilizável para categorias, status e tags técnicas. */
export const Badge: React.FC<BadgeProps> = ({
  children,
  className,
  variant = 'cyber',
  category,
  size = 'sm',
  ...props
}) => {
  const categoryStyles: Record<CourseCategory, string> = {
    desenvolvimento: 'bg-cyber-blue/10 text-cyber-blue border-cyber-blue/30',
    dados: 'bg-electric-indigo/10 text-electric-indigo border-electric-indigo/30',
    ia: 'bg-[rgba(255,246,228,0.1)] text-[#ffe173] border-[#ffe173]/30 [.light_&]:bg-amber-100 [.light_&]:text-amber-900 [.light_&]:border-amber-400 [.sepia_&]:bg-[#e5d3ad] [.sepia_&]:text-[#594019] [.sepia_&]:border-[#a1834e]',
    cloud: 'bg-cyber-blue/10 text-[#74f5ff] border-[#74f5ff]/30 [.light_&]:bg-cyan-100 [.light_&]:text-cyan-900 [.light_&]:border-cyan-400 [.sepia_&]:bg-[#e0dec9] [.sepia_&]:text-[#385141] [.sepia_&]:border-[#718b73]',
    seguranca: 'bg-[rgba(255,180,171,0.1)] text-[#ffb4ab] border-[#ffb4ab]/30 [.light_&]:bg-rose-100 [.light_&]:text-rose-900 [.light_&]:border-rose-400 [.sepia_&]:bg-[#f1d6c7] [.sepia_&]:text-[#72372e] [.sepia_&]:border-[#a97560]',
    infraestrutura: 'bg-surface-container/60 text-text-muted border-outline-variant',
    outros: 'bg-surface-low text-text-primary border-outline/40',
  };

  const variants = {
    cyber: 'bg-cyber-blue/12 text-cyber-blue border border-cyber-blue/30',
    indigo: 'bg-electric-indigo/12 text-electric-indigo border border-electric-indigo/30',
    outline: 'bg-transparent text-text-muted border border-outline-variant',
    category: category ? categoryStyles[category] : 'bg-cyber-blue/10 text-cyber-blue border-cyber-blue/30',
  };

  const sizes = {
    sm: 'text-[11px] px-2 py-0.5 font-mono tracking-wider uppercase',
    md: 'text-xs px-2.5 py-1 font-mono tracking-wider uppercase',
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-[0.25rem] font-medium border border-solid transition-colors',
        category ? categoryStyles[category] : variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
