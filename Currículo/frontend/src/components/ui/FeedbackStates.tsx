/**
 * Componentes padronizados de feedback visual (`LoadingState`, `ErrorState`, `EmptyState`)
 * com atributos ARIA (`role="status"`, `role="alert"`, `aria-live`) para acessibilidade.
 */
import React from 'react';
import { Loader2, AlertTriangle, Inbox } from 'lucide-react';
import { Button } from './Button';

interface LoadingStateProps {
  message?: string;
}

/** Estado de carregamento acessível com região `aria-live="polite"`. */
export const LoadingState: React.FC<LoadingStateProps> = ({
  message = 'Carregando informações...',
}) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center p-12 space-y-4 text-center rounded-[0.25rem] bg-surface-low/80 border border-outline-variant/60"
    >
      <Loader2 className="w-8 h-8 text-cyber-blue animate-spin" aria-hidden="true" />
      <span className="text-sm font-mono text-text-muted">{message}</span>
    </div>
  );
};

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

/** Estado de erro acessível (`role="alert"`) com ação opcional de nova tentativa. */
export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Erro ao carregar dados',
  message = 'Ocorreu uma falha inesperada. Por favor, tente novamente.',
  onRetry,
}) => {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center p-12 space-y-4 text-center rounded-[0.25rem] bg-[#ffb4ab]/10 border border-[#ffb4ab]/30 [.light_&]:bg-rose-50 [.light_&]:border-rose-300"
    >
      <AlertTriangle className="w-8 h-8 text-[#ffb4ab] [.light_&]:text-rose-700" aria-hidden="true" />
      <h3 className="text-base font-bold text-text-primary">{title}</h3>
      <p className="text-xs text-text-muted max-w-md">{message}</p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          Tentar Novamente
        </Button>
      )}
    </div>
  );
};

interface EmptyStateProps {
  title?: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}

/** Estado vazio para listagens sem resultados ou filtros sem correspondência. */
export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'Nenhum resultado encontrado',
  message = 'Não encontramos nenhum item correspondente aos filtros selecionados.',
  actionLabel,
  onAction,
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 space-y-4 text-center rounded-[0.25rem] bg-surface-low/80 border border-outline-variant/60">
      <Inbox className="w-8 h-8 text-outline" aria-hidden="true" />
      <h3 className="text-base font-bold text-text-primary">{title}</h3>
      <p className="text-xs text-text-muted max-w-md">{message}</p>
      {actionLabel && onAction && (
        <Button variant="outline" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

