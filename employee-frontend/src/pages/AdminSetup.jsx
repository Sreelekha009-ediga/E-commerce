import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import Swal from 'sweetalert2';
import {
  Container,
  TextField,
  Button,
  Box,
  Typography,
  CircularProgress,
  Paper,
  Divider
} from '@mui/material';
import { authAPI } from '../api';

export default function AdminSetup() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSetup = async (data) => {
    setLoading(true);
    try {
      await authAPI.setupAdmin(data);

      Swal.fire({
        icon: 'success',
        title: 'Admin Setup Successful',
        text: 'You can now login with your admin credentials',
        timer: 1500,
        showConfirmButton: false,
        background: '#fefefe',
      });

      setTimeout(() => {
        navigate('/');
      }, 1600);
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Setup Failed',
        text: error.response?.data?.message || 'An error occurred during setup',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f8fafc',
        position: 'relative'
      }}
    >
      <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 1 }}>
        <Paper 
          elevation={0}
          sx={{ 
            p: 4, 
            borderRadius: 4,
            background: 'white',
            border: '1px solid #e5e7eb',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            maxWidth: '400px',
            mx: 'auto'
          }}
        >
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography 
              variant="h4" 
              sx={{ 
                fontWeight: 700, 
                color: '#1a1a1a',
                mb: 1
              }}
            >
              Admin Setup
            </Typography>
            <Typography 
              variant="body1" 
              sx={{ 
                color: '#666',
                fontSize: '0.95rem'
              }}
            >
              Create the initial admin account
            </Typography>
          </Box>

          <form onSubmit={handleSubmit(handleSetup)} noValidate>
            <TextField
              label="Email"
              variant="outlined"
              fullWidth
              margin="normal"
              {...register('email', { 
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address'
                }
              })}
              error={!!errors.email}
              helperText={errors.email?.message}
            />
            
            <TextField
              label="Password"
              type="password"
              variant="outlined"
              fullWidth
              margin="normal"
              {...register('password', { 
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters'
                }
              })}
              error={!!errors.password}
              helperText={errors.password?.message}
            />
            
            <TextField
              label="Setup Key"
              type="password"
              variant="outlined"
              fullWidth
              margin="normal"
              {...register('setupKey', { 
                required: 'Setup key is required'
              })}
              error={!!errors.setupKey}
              helperText={errors.setupKey?.message}
            />
            
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              size="large"
              disabled={loading}
              sx={{ mt: 3, mb: 2, py: 1.2 }}
            >
              {loading ? <CircularProgress size={24} /> : 'Create Admin Account'}
            </Button>
          </form>
          
          <Divider sx={{ my: 2 }} />
          
          <Box sx={{ textAlign: 'center' }}>
            <Button 
              onClick={() => navigate('/')} 
              variant="text" 
              sx={{ textTransform: 'none' }}
            >
              Back to Login
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}