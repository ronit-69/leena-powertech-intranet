import React from 'react';
import { Typography, Box, Divider } from '@mui/material';

const KnowledgeCentre = () => (
  <Box sx={{ padding: 3, maxWidth: 900, margin: 'auto' }}>
    <Typography variant="h4" gutterBottom>
      Knowledge Centre
    </Typography>

    <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
      What is EPC?
    </Typography>
    <Typography paragraph>
      EPC stands for Engineering, Procurement, and Construction. It is a common form of contracting arrangement within the construction industry where the EPC contractor is responsible for all activities from design, procurement of materials, and construction, up to commissioning and handover of the project to the owner or operator.
    </Typography>
    
    <Divider sx={{ my: 2 }} />

    <Typography variant="h6" gutterBottom>
      What is an ABC Cable?
    </Typography>
    <Typography paragraph>
      ABC (Aerial Bundled Cable) is a distribution cable used in overhead power lines with individual insulated conductors tightly bundled together. It offers enhanced safety and is suitable for both urban and rural electrification by reducing the risk of short circuits and outages.
    </Typography>

    <Divider sx={{ my: 2 }} />

    <Typography variant="h6" gutterBottom>
      What is an LT Cable?
    </Typography>
    <Typography paragraph>
      LT Cable stands for Low Tension Cable. These cables are designed to carry low voltage electricity typically below 1000 volts, often used for domestic, commercial, and small industrial purposes.
    </Typography>

    <Divider sx={{ my: 2 }} />

    <Typography variant="h6" gutterBottom>
      What is a PSC Pole?
    </Typography>
    <Typography paragraph>
      PSC (Pre-stressed Concrete) Poles are electrical poles made from pre-stressed concrete, designed for durability and robustness. They are extensively used in power transmission and distribution for their resistance to weather and mechanical stresses.
    </Typography>
  </Box>
);

export default KnowledgeCentre;
