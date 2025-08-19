import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { createTheme, ThemeProvider, CssBaseline, Box, Typography, Slide } from '@mui/material';
import Navbar from './Navbar';
import Home from './pages/Home';
import KnowledgeCentre from './pages/KnowledgeCentre';
import Achievements from './pages/Achievements';
import Departments from './pages/Departments';
import Login from './pages/Login';

const theme = createTheme({
  palette: {
    primary: {
      main: '#4caf50',   // Bright green
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#ff9800',   // Bright orange
    },
    background: {
      default: '#f0fff4',   // Very light greenish-white
      paper: '#ffffff',
    },
    text: {
      primary: '#2e7d32',   // Dark green
      secondary: '#2e7d32',
    },
  },
  typography: {
    fontFamily: 'Poppins, Arial, sans-serif',
    h3: {
      fontWeight: 700,
      letterSpacing: '0.05em',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          transition: 'background-color 0.3s ease, transform 0.3s ease',
          '&:hover': {
            transform: 'scale(1.05)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          transition: 'box-shadow 0.4s ease',
          '&:hover': {
            boxShadow: '0 8px 20px rgba(76, 175, 80, 0.5)',
            transform: 'translateY(-6px)',
            transition: 'all 0.3s ease',
          },
        },
      },
    },
  },
});

function App() {
  const [user, setUser] = useState(null);

  if (!user) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box
          sx={{ 
            height: '100vh',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            bgcolor: 'background.default' 
          }}
        >
          <Slide direction="up" in={true} mountOnEnter unmountOnExit>
            <Box>
              <Login onLogin={setUser} />
            </Box>
          </Slide>
        </Box>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box
          sx={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            bgcolor: 'background.default',
          }}
        >
          <header>
            <Navbar onLogout={() => setUser(null)} />

           
          </header>

          <Box sx={{ flexGrow: 1, padding: 4, maxWidth: 1200, margin: 'auto', width: '100%' }}>
            <Slide direction="left" in={true} mountOnEnter unmountOnExit timeout={500}>
              <Box>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/knowledge-centre" element={<KnowledgeCentre />} />
                  <Route path="/achievements" element={<Achievements />} />
                  <Route path="/departments" element={<Departments loggedInUserEmail={user.email || ''} />} />
                  <Route path="*" element={<Navigate to="/" />} />
                </Routes>
              </Box>
            </Slide>
          </Box>

          <footer>
            <Box
              sx={{
                bgcolor: 'primary.main',
                color: 'white',
                padding: 1.5,
                textAlign: 'center',
                fontSize: '0.85rem',
                letterSpacing: '0.05em',
              }}
            >
              © {new Date().getFullYear()} Leena PowerTech | Developed by Ronit Patil
            </Box>
          </footer>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;
