'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

import { THEME_STORAGE_KEY, THEME_SYSTEM_KEY } from '@/lib/themeScript';

type Theme = 'light' | 'dark';

const systemTheme = (): Theme => (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

function savedTheme(): Theme {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Private mode: nothing was saved.
  }
  return systemTheme();
}

const currentTheme = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

function clearStored() {
  try {
    window.localStorage.removeItem(THEME_STORAGE_KEY);
    window.localStorage.removeItem(THEME_SYSTEM_KEY);
  } catch {
    // Private mode: nothing was saved.
  }
}

/**
 * Light / dark switch. The page follows the visitor's system setting (lib/themeScript.ts
 * sets <html data-theme> before paint). A press saves a choice only while it differs from
 * the system, and a later change of the system setting wins again.
 */
export default function ThemeToggle({ className = '' }: { className?: string }) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    // React drops the attribute if it ever has to rebuild the whole document.
    if (!root.dataset.theme) root.dataset.theme = savedTheme();
    setTheme(currentTheme());
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const follow = () => {
      clearStored();
      root.dataset.theme = media.matches ? 'dark' : 'light';
    };
    media.addEventListener('change', follow);
    const observer = new MutationObserver(() => setTheme(currentTheme()));
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    return () => {
      media.removeEventListener('change', follow);
      observer.disconnect();
    };
  }, []);

  const toggle = () => {
    const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark';
    const system = systemTheme();
    document.documentElement.dataset.theme = next;
    if (next === system) {
      clearStored();
      return;
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
      window.localStorage.setItem(THEME_SYSTEM_KEY, system);
    } catch {
      // Private mode: the choice lasts until the page reloads.
    }
  };

  const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  const Icon = theme === 'dark' ? Sun : Moon;
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${className}`}
    >
      {/* Until the theme is known the icon is hidden, not guessed. */}
      <Icon className={`h-[18px] w-[18px] ${theme ? '' : 'opacity-0'}`} strokeWidth={2} aria-hidden />
    </button>
  );
}
