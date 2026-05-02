import React from 'react';
import { Card, CardContent, Typography, Box, Chip } from '@mui/material';
import { formatTimestamp } from '../utils/helpers.js';

const TYPE_COLORS = {
  'Placement': 'error',
  'Result': 'warning',
  'Event': 'primary'
};

export default function NotificationCard({ notification, isRead, onMarkRead }) {
  const { ID, Type, Message, Timestamp, score } = notification;

  return (
    <Card 
      onClick={() => onMarkRead(ID)}
      sx={{ 
        mb: 2, 
        cursor: 'pointer',
        backgroundColor: isRead ? '#f9f9f9' : '#ffffff',
        borderLeft: isRead ? '4px solid transparent' : '4px solid #1976d2',
        opacity: isRead ? 0.7 : 1,
        transition: '0.3s'
      }}
    >
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
          <Chip 
            label={Type} 
            color={TYPE_COLORS[Type] || 'default'} 
            size="small" 
          />
          <Typography variant="caption" color="text.secondary">
            {formatTimestamp(Timestamp)}
          </Typography>
        </Box>
        <Typography 
          variant="body1" 
          sx={{ fontWeight: isRead ? 'normal' : 'bold' }}
        >
          {Message}
        </Typography>
        {score && (
          <Typography variant="caption" color="text.secondary" display="block" mt={1}>
            Score: {score.toFixed(4)}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}
