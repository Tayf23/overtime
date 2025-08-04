'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

type ThemeMode = 'light' | 'dark';

interface ThemeContextType {
  mode: ThemeMode;
  actualTheme: 'light' | 'dark';
  setMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
}

// Helper function to get initial theme
const getInitialTheme = (): ThemeMode => {
  // Always return 'light' on server-side to match initial render
  if (typeof window === 'undefined') return 'light';
  
  try {
    // First check localStorage for user preference
    const stored = localStorage.getItem('theme-preference');
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
    
    // Fallback to system preference
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    return mediaQuery.matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
};

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  // Initialize with 'light' to match server-side rendering
  const [mode, setMode] = useState<ThemeMode>('light');
  const [mounted, setMounted] = useState(false);

  // The actual theme is the same as the mode
  const actualTheme: 'light' | 'dark' = mode;

  // Set mounted state and apply initial theme
  useEffect(() => {
    // Get the correct initial theme when component mounts on client
    const initialTheme = getInitialTheme();
    setMode(initialTheme);
    setMounted(true);
    // Apply the initial theme immediately when component mounts
    applyTheme(initialTheme);
  }, []);

  // Listen for system theme changes only if user hasn't set a preference
  useEffect(() => {
    if (!mounted) return;
    
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      // Only change if user hasn't explicitly set a preference
      const stored = localStorage.getItem('theme-preference');
      if (!stored) {
        setMode(e.matches ? 'dark' : 'light');
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [mounted]);

  const applyTheme = (theme: 'light' | 'dark') => {
    if (typeof document !== 'undefined') {
      const htmlElement = document.documentElement;
      const bodyElement = document.body;

      if (theme === 'dark') {
        htmlElement.classList.add('pf-v6-theme-dark');
        bodyElement.classList.add('pf-v6-theme-dark');
        htmlElement.classList.remove('pf-v6-theme-light');
        bodyElement.classList.remove('pf-v6-theme-light');
      } else {
        htmlElement.classList.add('pf-v6-theme-light');
        bodyElement.classList.add('pf-v6-theme-light');
        htmlElement.classList.remove('pf-v6-theme-dark');
        bodyElement.classList.remove('pf-v6-theme-dark');
      }
    }
  };

  // Apply theme when actualTheme changes
  useEffect(() => {
    if (mounted) {
      applyTheme(actualTheme);
    }
  }, [actualTheme, mounted]);

  const handleSetMode = (newMode: ThemeMode) => {
    setMode(newMode);
    // Persist user preference to localStorage
    try {
      localStorage.setItem('theme-preference', newMode);
    } catch (error) {
      console.warn('Failed to save theme preference to localStorage:', error);
    }
  };

  const value: ThemeContextType = {
    mode,
    actualTheme,
    setMode: handleSetMode,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
