import React from 'react';
import { clsx } from 'clsx';
import { Loader2 } from 'lucide-react';

/** Propriedades do componente `Button` acessível (alvo mínimo >= 44px no padrão). */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Estilo visual do botão. */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  /** Dimensão do botão e altura mínima de toque. */
  size?: 'sm' | 'md' | 'lg';
  /** Exibe indicador de carregamento e desabilita interação. */
  isLoading?: boolean;
  /** Ícone opcional posicionado à esquerda do rótulo. */
  leftIcon?: React.ReactNode;
  /** Ícone opcional posicionado à direita do rótulo. */
  rightIcon?: React.ReactNode;
}

/** Botão padrão reutilizável com suporte a `forwardRef`, foco visível e estado de loading. */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-medium transition-all duration-200 rounded-[0.25rem] focus-visible:outline-2 focus-visible:outline-cyber-blue focus-visible:outline-offset-3 disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

    const variants = {
      primary:
        'bg-cyber-blue text-cyber-blue-fg hover:bg-cyber-blue-hover hover:shadow-[0_0_15px_rgba(0,242,255,0.35)] active:opacity-90 font-semibold',
      secondary:
        'bg-[#3131c0] text-[#ffffff] hover:bg-[#2f2ebe] hover:shadow-[0_0_15px_rgba(192,193,255,0.3)] active:bg-[#1000a9]',
      outline:
        'border border-cyber-blue text-cyber-blue bg-transparent hover:bg-cyber-blue/10 hover:shadow-[0_0_12px_rgba(0,242,255,0.2)]',
      ghost:
        'bg-transparent text-text-muted hover:text-cyber-blue hover:bg-surface-container/60',
    };

    const sizes = {
      sm: 'text-xs px-3 py-1.5 gap-1.5 min-h-[36px] sm:min-h-[32px]',
      md: 'text-sm px-4 py-2 gap-2 min-h-[44px]',
      lg: 'text-base px-6 py-3 gap-2.5 min-h-[48px]',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={clsx(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin text-current" />
        ) : (
          <>
            {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
            <span>{children}</span>
            {rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
