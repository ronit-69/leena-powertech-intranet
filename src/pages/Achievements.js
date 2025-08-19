import React from 'react';
import { Grid, Card, CardMedia, CardContent, Typography, Box } from '@mui/material';

const achievements = [
  {
    title: "Completed 50+ EPC Projects",
    description:
      "Successfully executed engineering, procurement, and construction projects across India and neighboring countries.",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=60",
  },
  {
    title: "Best Electrical Contractor Award 2023",
    description:
      "Awarded by the National Power Association for outstanding performance and innovation.",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=60",
  },
  {
    title: "Renewable Energy Implementations",
    description:
      "Implemented cutting-edge renewable energy solutions yielding 20% energy savings for our clients.",
    image:
      "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=800&q=60",
  },
  {
    title: "ISO 9001:2015 Certification",
    description:
      "Achieved certification for quality management systems, ensuring excellence and continuous improvement.",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=60",
  },
  {
    title: "Strategic Partnerships",
    description:
      "Established strong partnerships with leading power equipment manufacturers to enhance our offerings.",
    image:
      "https://images.unsplash.com/photo-1532619675605-c86d28bdf781?auto=format&fit=crop&w=800&q=60",
  },
];

const Achievements = () => (
  <Box sx={{ maxWidth: 1000, margin: "auto", padding: 3 }}>
    <Typography
      variant="h4"
      gutterBottom
      fontWeight="bold"
      textAlign="center"
      sx={{ mb: 4 }}
    >
      Our Achievements
    </Typography>

    <Grid container spacing={4}>
      {achievements.map(({ title, description, image }, index) => (
        <Grid
          item
          xs={12}
          sm={6}
          key={index}
          sx={{
            // Create alternating left/right alignment
            display: "flex",
            justifyContent: index % 2 === 0 ? "flex-start" : "flex-end",
          }}
        >
          <Card
            sx={{
              width: 450,
              minHeight: 300,
              display: "flex",
              flexDirection: "column",
              boxShadow: 4,
              borderRadius: 2,
            }}
          >
            <CardMedia
              component="img"
              height="180"
              image={image}
              alt={title}
              sx={{ objectFit: "cover" }}
            />
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography variant="h6" component="div" gutterBottom fontWeight="bold">
                {title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {description}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  </Box>
);

export default Achievements;
