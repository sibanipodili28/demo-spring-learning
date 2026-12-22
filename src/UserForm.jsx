import React, { useState } from 'react';
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
  Alert,
  Stack
} from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

const UserForm = () => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState(null);
  const [designation, setDesignation] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    const payload = {
      name: name,
      age: parseInt(age, 10),
      dateOfBirth: dateOfBirth ? dateOfBirth.format('YYYY-MM-DD') : null,
      designation: designation,
    };

    try {
      const response = await fetch('http://localhost:8081/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Failed to save user data');
      }

      const data = await response.json();
      setStatus({
        type: 'success',
        message: `User "${data.name}" saved successfully with ID: ${data.id}`,
      });

      // Clear form after submission
      setName('');
      setAge('');
      setDateOfBirth(null);
      setDesignation('');
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Could not connect to the Spring Boot server.',
      });
    }
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Container maxWidth="sm" sx={{ mt: 5 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h5" component="h1" gutterBottom>
            User Registration Form
          </Typography>

          {status.message && (
            <Alert severity={status.type} sx={{ mb: 3 }}>
              {status.message}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={3}>
              <TextField
                label="Name"
                variant="outlined"
                fullWidth
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <TextField
                label="Age"
                type="number"
                variant="outlined"
                fullWidth
                required
                inputProps={{ min: 1, max: 120 }}
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />

              <DatePicker
                label="Date of Birth"
                value={dateOfBirth}
                onChange={(newValue) => setDateOfBirth(newValue)}
                format="YYYY-MM-DD"
                disableFuture
                slotProps={{
                  textField: {
                    fullWidth: true,
                    required: true,
                  },
                }}
              />

              <TextField
                label="Designation"
                variant="outlined"
                fullWidth
                required
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
              />

              <Button type="submit" variant="contained" size="large" fullWidth>
                Submit
              </Button>
            </Stack>
          </Box>
        </Paper>
      </Container>
    </LocalizationProvider>
  );
};

export default UserForm;
