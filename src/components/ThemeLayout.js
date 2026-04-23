'use client';

import { CssBaseline, AppBar, Toolbar, Typography, Container, Box } from '@mui/material';
import { CustomThemeProvider } from '../context/ThemeContext';
import ThemeToggle from './ThemeToggle';

export default function ThemeLayout({ children }) {
  return (
    <CustomThemeProvider>
      <CssBaseline />
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            QR Menu
          </Typography>
          <ThemeToggle />
        </Toolbar>
      </AppBar>
      <Container maxWidth="md">
        <Box mt={4}>{children}</Box>
      </Container>
    </CustomThemeProvider>
  );
}
