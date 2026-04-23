'use client';

import { createContext, useState, useEffect, useMemo } from 'react';
import { createTheme, ThemeProvider, responsiveFontSizes } from '@mui/material/styles';
import { deepmerge } from '@mui/utils';

export const ThemeContext = createContext();

export const CustomThemeProvider = ({ children }) => {
  const [mode, setMode] = useState(undefined); // undefined = not ready

  useEffect(() => {
    const saved = localStorage.getItem('themeMode');
    setMode(saved || 'light');
  }, []);

  const toggleTheme = () => {
    setMode((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      localStorage.setItem('themeMode', next);
      return next;
    });
  };

  const baseTheme = {
    typography: {
      fontFamily: `'Geist', 'Roboto', 'Helvetica', 'Arial', sans-serif`,
    },
    shape: { borderRadius: 12 },
    spacing: 8,
  };

  const lightTheme = {
    palette: {
      mode: 'light',
      primary: { main: '#1976d2' },
      background: { default: '#f5f5f5', paper: '#ffffff' },
    },
  };

  const darkTheme = {
    palette: {
      mode: 'dark',
      primary: { main: '#90caf9' },
      background: { default: '#121212', paper: '#1e1e1e' },
    },
  };

  const theme = useMemo(() => {
    if (!mode) return createTheme(); // temporary fallback
    const selected = mode === 'light' ? lightTheme : darkTheme;
    return responsiveFontSizes(createTheme(deepmerge(baseTheme, selected)));
  }, [mode]);

  // ⛔ Prevent hydration mismatch
  if (!mode) return null;

  return (
    <ThemeContext.Provider value={{ toggleTheme, mode }}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ThemeContext.Provider>
  );
};
