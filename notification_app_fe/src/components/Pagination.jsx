import React from 'react';
import { Box, Button, Typography, MenuItem, Select, FormControl } from '@mui/material';

export default function Pagination({ page, limit, onPageChange, onLimitChange }) {
  return (
    <Box display="flex" justifyContent="space-between" alignItems="center" mt={3} mb={2}>
      <Box display="flex" gap={1}>
        <Button 
          variant="outlined" 
          disabled={page <= 1} 
          onClick={() => onPageChange(page - 1)}
        >
          Prev
        </Button>
        <Button 
          variant="outlined" 
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </Button>
      </Box>
      <Box display="flex" alignItems="center" gap={2}>
        <Typography variant="body2">Page {page}</Typography>
        <FormControl size="small" variant="standard">
          <Select
            value={limit}
            onChange={(e) => onLimitChange(e.target.value)}
          >
            <MenuItem value={5}>5 / page</MenuItem>
            <MenuItem value={10}>10 / page</MenuItem>
            <MenuItem value={20}>20 / page</MenuItem>
          </Select>
        </FormControl>
      </Box>
    </Box>
  );
}
