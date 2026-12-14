'use client';

import React, { useSyncExternalStore } from 'react';
import { Sun, Moon, Coffee } from 'lucide-react';

/** Os três temas válidos; valores não reconhecidos voltam para o tema escuro. */
type Theme = 'dark' | 'light' | 'sepia';
const THEMES: Theme[] = ['dark', 'light', 'sepia'];

function getThemeSnapshot(): Theme {
  if (typeof document === 'undefined') return 'dark';
  const theme = document.documentElement.getAttribute('data-theme');
  if (theme === 'dark' || theme === 'light' || theme === 'sepia') return theme;
  if (document.documentElement.classList.contains('sepia')) return 'sepia';
  return document.documentElement.classList.contains('light') ? 'light' : 'dark';
}

function getServerSnapshot(): Theme {
  return 'dark';
}

/** Observa mudanças externas no <html> sem depender de estado React duplicado. */
function subscribeTheme(callback: () => void) {
  if (typeof document === 'undefined') return () => {};
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class', 'data-theme'],
  });
  return () => observer.disconnect();
}

const emptySubscribe = () => () => {};

/** Aplica o tema no elemento raiz e mantém o contrato com CSS e localStorage. */
function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.remove(...THEMES);
  root.classList.add(theme);
  root.setAttribute('data-theme', theme);
  try {
    window.localStorage.setItem('theme', theme);
  } catch {
    // O site continua utilizável quando armazenamento local estiver indisponível.
  }
}

/**
 * Alternador acessível de três estados: Escuro → Claro → Sépia → Escuro.
 * O atributo data-theme e as classes no <html> mantêm compatibilidade com o
 * design system existente e impedem discrepâncias entre rotas.
 */
export const ThemeToggle: React.FC = () => {
  const isClient = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerSnapshot);
  const nextTheme = THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length];
  const labels: Record<Theme, string> = {
    dark: 'Escuro',
    light: 'Claro',
    sepia: 'Sépia',
  };

  if (!isClient) {
    return (
      <div
        className="h-11 w-11 rounded-[0.25rem] border border-outline-variant bg-transparent opacity-0"
        aria-hidden="true"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => applyTheme(nextTheme)}
      aria-label={`Ativar tema ${labels[nextTheme].toLowerCase()}`}
      title={`Tema atual: ${labels[theme]}. Alternar para ${labels[nextTheme]}`}
      className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center p-2 rounded-[0.25rem] text-text-muted hover:text-cyber-blue hover:bg-surface-container border border-transparent hover:border-outline-variant transition-colors focus-visible:outline-2 focus-visible:outline-cyber-blue cursor-pointer"
    >
      {theme === 'dark' ? (
        <Sun className="w-4 h-4 text-[#ffe173]" aria-hidden="true" />
      ) : theme === 'light' ? (
        <Coffee className="w-4 h-4 text-[#63501a]" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4 text-cyber-blue" aria-hidden="true" />
      )}
    </button>
  );
};
