'use client';

import { useContext } from 'react';
import { IconButton, Tooltip } from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';     // 🌙 dark theme
import LightModeIcon from '@mui/icons-material/LightMode'; 
import { ThemeContext } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { toggleTheme, mode } = useContext(ThemeContext);

  return (
    <Tooltip title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}>
      <IconButton color="inherit" onClick={toggleTheme}>
        {mode === 'light' ? <LightModeIcon /> : <DarkModeIcon />}
      </IconButton>
    </Tooltip>
  );
}
