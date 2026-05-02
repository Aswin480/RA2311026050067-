import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, CircularProgress, Alert, Button, FormControl, Select, MenuItem, Snackbar } from '@mui/material';
import { Link } from 'react-router-dom';
import { useNotifications } from '../hooks/useNotifications.js';
import NotificationList from '../components/NotificationList.jsx';
import Filter from '../components/Filter.jsx';
import { Log } from '../middleware/logger.js';
import { computePriorityScore } from '../utils/helpers.js';

export default function PriorityInbox() {
  const [priorityCount, setPriorityCount] = useState(10);
  const [type, setType] = useState('All');
  const [toastMessage, setToastMessage] = useState('');
  const [filteredData, setFilteredData] = useState([]);

  // Fetch all notifications without pre-limiting so we can filter locally
  const { data, loading, error } = useNotifications();

  useEffect(() => {
    Log("frontend", "info", "page", "Priority Inbox page mounted");
  }, []);

  useEffect(() => {
    if (data && data.length > 0) {
      let viewedIds = [];
      try {
        const saved = localStorage.getItem('viewed_notification_ids');
        if (saved) viewedIds = JSON.parse(saved);
      } catch (e) {}

      // "displays the top 'n' most important unread notifications first"
      let unread = data.filter(n => !viewedIds.includes(n.ID));
      
      // Filter by type if necessary
      if (type !== 'All') {
        unread = unread.filter(n => n.Type === type);
      }
      
      const scored = unread.map(item => ({
        ...item,
        score: computePriorityScore(item)
      }));
      
      scored.sort((a, b) => b.score - a.score);
      setFilteredData(scored.slice(0, priorityCount));
    } else {
      setFilteredData([]);
    }
  }, [data, priorityCount, type]);

  const handleShowToast = (msg) => setToastMessage(msg);
  const handleCloseToast = () => setToastMessage('');

  const handleCountChange = (e) => {
    const newCount = e.target.value;
    setPriorityCount(newCount);
    Log("frontend", "info", "component", `Priority count changed to: ${newCount}`);
  };

  const handleTypeChange = (newType) => {
    setType(newType);
    Log("frontend", "info", "component", `Priority Filter changed to: ${newType}`);
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box display="flex" alignItems="center" gap={2}>
          <img src="/campusnotify-logo.svg" alt="CampusNotify Logo" style={{ height: '40px' }} />
          <Typography variant="h4" component="h1" color="error">
            Priority Inbox
          </Typography>
        </Box>
        <Button component={Link} to="/notifications" variant="outlined">
          All Notifications
        </Button>
      </Box>

      <Box display="flex" gap={2} mb={3} alignItems="center" flexWrap="wrap">
        <Box display="flex" alignItems="center" gap={2}>
          <Typography variant="body1">Show top:</Typography>
          <FormControl size="small">
            <Select
              value={priorityCount}
              onChange={handleCountChange}
            >
              <MenuItem value={5}>5</MenuItem>
              <MenuItem value={10}>10</MenuItem>
              <MenuItem value={15}>15</MenuItem>
              <MenuItem value={20}>20</MenuItem>
            </Select>
          </FormControl>
        </Box>
        <Box flex={1} minWidth={120}>
          <Filter currentType={type} onTypeChange={handleTypeChange} />
        </Box>
      </Box>

      {loading ? (
        <Box display="flex" justifyContent="center" py={4}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Alert severity="error">{error}</Alert>
      ) : (
        <NotificationList notifications={filteredData} onShowToast={handleShowToast} />
      )}

      <Snackbar
        open={Boolean(toastMessage)}
        autoHideDuration={3000}
        onClose={handleCloseToast}
        message={toastMessage}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </Container>
  );
}
