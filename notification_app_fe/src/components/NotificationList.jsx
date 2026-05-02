import React, { useState, useEffect } from 'react';
import NotificationCard from './NotificationCard.jsx';
import { Box, Typography, Fade, Button } from '@mui/material';
import InboxOutlinedIcon from '@mui/icons-material/InboxOutlined';
import DoneAllIcon from '@mui/icons-material/DoneAll';

export default function NotificationList({ notifications, onShowToast }) {
  const [viewedIds, setViewedIds] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('viewed_notification_ids');
    if (saved) {
      try {
        setViewedIds(JSON.parse(saved));
      } catch(e) {}
    }
  }, []);

  const handleMarkRead = (id) => {
    if (!viewedIds.includes(id)) {
      const updated = [...viewedIds, id];
      setViewedIds(updated);
      localStorage.setItem('viewed_notification_ids', JSON.stringify(updated));
    }
  };

  const handleMarkAllRead = () => {
    const allIds = notifications.map(n => n.ID);
    const newViewed = Array.from(new Set([...viewedIds, ...allIds]));
    setViewedIds(newViewed);
    localStorage.setItem('viewed_notification_ids', JSON.stringify(newViewed));
    if (onShowToast) onShowToast("All notifications marked as read");
  };

  if (!notifications || notifications.length === 0) {
    return (
      <Fade in={true} timeout={800}>
        <Box p={5} textAlign="center" color="text.secondary">
          <InboxOutlinedIcon sx={{ fontSize: 60, mb: 1, opacity: 0.5 }} />
          <Typography variant="h6">You're all caught up!</Typography>
          <Typography variant="body2">No notifications found.</Typography>
        </Box>
      </Fade>
    );
  }

  const unreadCount = notifications.filter(n => !viewedIds.includes(n.ID)).length;

  return (
    <Box>
      {unreadCount > 0 && (
        <Fade in={true} timeout={400}>
          <Box display="flex" justifyContent="flex-end" mb={2}>
            <Button 
              size="small" 
              startIcon={<DoneAllIcon />} 
              onClick={handleMarkAllRead}
            >
              Mark all as read
            </Button>
          </Box>
        </Fade>
      )}

      {notifications.map((notif, index) => (
        <Fade in={true} timeout={400 + (Math.min(index, 10) * 100)} key={notif.ID}>
          <div>
            <NotificationCard 
              notification={notif} 
              isRead={viewedIds.includes(notif.ID)}
              onMarkRead={handleMarkRead}
            />
          </div>
        </Fade>
      ))}
    </Box>
  );
}
