import React from 'react';
import { Box, Typography, Fade } from '@mui/material';

const Home = () => (
  <Box
    sx={{
      flex: 1,
      minHeight: 'calc(100vh - 64px - 48px)', // adjust heights as needed
      width: '100vw',
      position: 'relative',
      left: '50%',
      right: '50%',
      marginLeft: '-50vw',
      marginRight: '-50vw',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
    }}
  >
    {/* Background image with blur and dim */}
    <Box
      sx={{
        position: 'absolute',
        top: 0, left: 0, width: '100%', height: '100%',
        backgroundImage: `url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1350&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'blur(6px) brightness(0.65)',
        zIndex: 1,
      }}
    />

    {/* Fade-in text content */}
    <Fade in={true} timeout={1500}>
      <Box
        sx={{
          position: 'relative',
          zIndex: 2,
          p: 3,
          maxWidth: 700,
          color: 'white',
          textShadow: '2px 2px 10px rgba(0,0,0,0.85)',
        }}
      >
        <Typography variant="h2" sx={{ fontWeight: 'bold' }}>
          Welcome to Leena PowerTech
        </Typography>
        <Typography variant="h5" sx={{ mt: 1, fontStyle: 'italic', fontWeight: 500 }}>
          Together, powering progress and possibilities.
        </Typography>
      </Box>
    </Fade>
  </Box>
);

export default Home;
