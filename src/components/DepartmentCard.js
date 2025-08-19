import React from 'react';
import { Card, CardContent, Typography, Button, CardActions } from '@mui/material';

const DepartmentCard = ({ label, description, link }) => (
  <Card
    sx={{
      minWidth: 275,
      margin: 2,
      boxShadow: 4,
      borderRadius: 3,
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      '&:hover': {
        transform: 'scale(1.05)',
        boxShadow: '0 12px 24px rgba(255, 152, 0, 0.4)', // Orange glow
      },
    }}
  >
    <CardContent>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: 'primary.main' }}>
        {label}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        {description}
      </Typography>
    </CardContent>
    {link && (
      <CardActions>
        <Button
          size="small"
          href={link}
          target="_blank"
          rel="noopener"
          color="secondary"
          variant="outlined"
          sx={{ fontWeight: 'bold' }}
        >
          Click Here
        </Button>
      </CardActions>
    )}
  </Card>
);

export default DepartmentCard;
