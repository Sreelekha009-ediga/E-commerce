import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Paper,
  Grid,
  Card,
  CardContent,
  Button,
  Divider
} from '@mui/material';
import { employeeAPI, productAPI, categoryAPI } from '../../api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    employees: 0,
    products: 0,
    categories: 0
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('isAdmin');
    navigate('/');
  };

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const [employees, products, categories] = await Promise.all([
          employeeAPI.getAll(),
          productAPI.getAll(),
          categoryAPI.getAll()
        ]);

        setStats({
          employees: employees.data.length,
          products: products.data.length,
          categories: categories.data.length
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Admin Dashboard
        </Typography>
        <Box>
          <Button 
            component={Link} 
            to="/admin/users" 
            variant="contained" 
            color="primary" 
            sx={{ mr: 2 }}
          >
            Manage Users
          </Button>
          <Button 
            variant="contained" 
            color="error" 
            onClick={handleLogout}
          >
            Logout
          </Button>
        </Box>
      </Box>

      <Grid container spacing={3}>
        {/* Stats Cards */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h5" component="div">
                Employees
              </Typography>
              <Typography variant="h3" color="primary">
                {loading ? '...' : stats.employees}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h5" component="div">
                Products
              </Typography>
              <Typography variant="h3" color="primary">
                {loading ? '...' : stats.products}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h5" component="div">
                Categories
              </Typography>
              <Typography variant="h3" color="primary">
                {loading ? '...' : stats.categories}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Admin Actions */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3, mt: 3 }}>
            <Typography variant="h5" gutterBottom>
              Admin Actions
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Grid container spacing={2}>
              <Grid item>
                <Button 
                  component={Link} 
                  to="/admin/users" 
                  variant="outlined"
                >
                  Manage Users
                </Button>
              </Grid>
              <Grid item>
                <Button 
                  component={Link} 
                  to="/products" 
                  variant="outlined"
                >
                  Manage Products
                </Button>
              </Grid>
              <Grid item>
                <Button 
                  component={Link} 
                  to="/categories" 
                  variant="outlined"
                >
                  Manage Categories
                </Button>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default AdminDashboard;