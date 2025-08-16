import React from 'react';
import { Card, CardMedia, CardContent, Typography, Box } from '@mui/material';

export default function ProductCard({ product }) {
  return (
    <Card
      sx={{
        maxWidth: 220,
        m: 2,
        borderRadius: 3,
        boxShadow: 3,
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        '&:hover': {
          transform: 'scale(1.03)',
          boxShadow: 6,
        },
      }}
    >
      <CardMedia
        component="img"
        height="160"
        image={product.image_url}
        alt={product.name}
        sx={{
          objectFit: 'cover',
          borderTopLeftRadius: 12,
          borderTopRightRadius: 12,
        }}
      />
      <CardContent sx={{ p: 2 }}>
        <Typography
          variant="subtitle1"
          fontWeight={600}
          noWrap
          title={product.name}
          sx={{ mb: 0.5 }}
        >
          {product.name}
        </Typography>
        <Typography variant="body1" color="primary" fontWeight={500}>
          ₹{product.price}
        </Typography>
      </CardContent>
    </Card>
  );
}
