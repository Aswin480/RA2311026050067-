import React from 'react';
import { FormControl, InputLabel, Select, MenuItem, Box } from '@mui/material';

export default function Filter({ currentType, onTypeChange }) {
  return (
    <Box mb={3} minWidth={120}>
      <FormControl fullWidth size="small">
        <InputLabel>Type</InputLabel>
        <Select
          value={currentType}
          label="Type"
          onChange={(e) => onTypeChange(e.target.value)}
        >
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Placement">Placement</MenuItem>
          <MenuItem value="Result">Result</MenuItem>
          <MenuItem value="Event">Event</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}
