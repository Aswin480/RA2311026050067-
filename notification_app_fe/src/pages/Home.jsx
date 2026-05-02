import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, CircularProgress, Alert, Button, Snackbar } from '@mui/material';
import { Link } from 'react-router-dom';
import { useNotifications } from '../hooks/useNotifications.js';
import NotificationList from '../components/NotificationList.jsx';
import Filter from '../components/Filter.jsx';
import Pagination from '../components/Pagination.jsx';
import { Log } from '../middleware/logger.js';

export default function Home() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [type, setType] = useState('All');
  const [toastMessage, setToastMessage] = useState('');

  const { data, loading, error } = useNotifications(page, limit, type);

  useEffect(() => {
    Log("frontend", "info", "page", "Home page mounted");
  }, []);

  const handleShowToast = (msg) => setToastMessage(msg);
  const handleCloseToast = () => setToastMessage('');

  const handleTypeChange = (newType) => {
    setType(newType);
    setPage(1); // reset to first page on filter change
    Log("frontend", "info", "component", `Filter changed to: ${newType}`);
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
    Log("frontend", "info", "component", `Page changed to: ${newPage}`);
  };

  const handleLimitChange = (newLimit) => {
    setLimit(newLimit);
    setPage(1);
    Log("frontend", "info", "component", `Limit changed to: ${newLimit}`);
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box display="flex" alignItems="center" gap={2}>
          <img src="/campusnotify-logo.svg" alt="CampusNotify Logo" style={{ height: '40px' }} />
          <Typography variant="h4" component="h1">
            All Notifications
          </Typography>
        </Box>
        <Button component={Link} to="/priority" variant="contained" color="primary">
          Priority Inbox
        </Button>
      </Box>

      <Filter currentType={type} onTypeChange={handleTypeChange} />

      {loading ? (
        <Box display="flex" justifyContent="center" py={4}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Alert severity="error">{error}</Alert>
      ) : (
        <>
          <NotificationList notifications={data} onShowToast={handleShowToast} />
          <Pagination 
            page={page} 
            limit={limit} 
            onPageChange={handlePageChange} 
            onLimitChange={handleLimitChange} 
          />
        </>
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
