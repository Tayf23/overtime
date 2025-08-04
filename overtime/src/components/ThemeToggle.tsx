'use client';

import React, { useState, useEffect } from 'react';
import {
  ToggleGroup,
  ToggleGroupItem,
} from '@patternfly/react-core';
import { SunIcon, MoonIcon } from '@patternfly/react-icons';
import { useTheme } from '../contexts/ThemeContext';

export const ThemeToggle: React.FC = () => {
  const { mode, setMode } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLightTheme = () => setMode('light');
  const handleDarkTheme = () => setMode('dark');

  // Prevent hydration mismatch by not rendering until mounted
  if (!mounted) {
    return (
      <ToggleGroup aria-label="Theme selection">
        <ToggleGroupItem
          icon={<SunIcon />}
          aria-label="Light theme"
          buttonId="light-theme"
          isSelected={true}
          onChange={handleLightTheme}
        />
        <ToggleGroupItem
          icon={<MoonIcon />}
          aria-label="Dark theme"
          buttonId="dark-theme"
          isSelected={false}
          onChange={handleDarkTheme}
        />
      </ToggleGroup>
    );
  }

  return (
    <ToggleGroup aria-label="Theme selection">
      <ToggleGroupItem
        icon={<SunIcon />}
        aria-label="Light theme"
        buttonId="light-theme"
        isSelected={mode === 'light'}
        onChange={handleLightTheme}
      />
      <ToggleGroupItem
        icon={<MoonIcon />}
        aria-label="Dark theme"
        buttonId="dark-theme"
        isSelected={mode === 'dark'}
        onChange={handleDarkTheme}
      />
    </ToggleGroup>
  );
};
