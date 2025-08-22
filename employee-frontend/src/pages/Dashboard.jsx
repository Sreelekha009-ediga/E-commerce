import { useState } from 'react';
import EmployeeTable from '../components/EmployeeTable';
import { useNavigate, Link } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  IconButton,
  AppBar,
  Toolbar,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  Divider,
  Avatar,
  InputBase,
  Paper
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  AccessTime as AccessTimeIcon,
  Event as EventIcon,
  AttachMoney as AttachMoneyIcon,
  Flag as FlagIcon,
  Search as SearchIcon,
  Menu as MenuIcon,
  Logout as LogoutIcon,
  Person as PersonIcon,
  CheckCircle as CheckCircleIcon,
  SentimentSatisfiedAlt as SmileIcon,
  GridOn as GridIcon,
  Inventory as InventoryIcon,
  Category as CategoryIcon
} from '@mui/icons-material';

export default function Dashboard() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/';
  };

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, active: true },
    { 
      text: 'Employee', 
      icon: <PeopleIcon />, 
      active: true,
      subItems: [
        { text: 'Manage Employee', active: true },
        { text: 'Department' },
        { text: 'Directory' }
      ]
    },
    { text: 'Products', icon: <InventoryIcon />, path: '/products' },
    { text: 'Categories', icon: <CategoryIcon />, path: '/categories' },
    { text: 'Attendance', icon: <AccessTimeIcon /> },
    { text: 'Time Off', icon: <EventIcon /> },
    { text: 'Payroll', icon: <AttachMoneyIcon /> },
    { text: 'Goals', icon: <FlagIcon /> }
  ];

  const statsCards = [
    { title: 'Total Employee', value: '25', icon: <PeopleIcon />, color: '#667eea' },
    { title: 'Active Employee', value: '20', icon: <CheckCircleIcon />, color: '#4caf50' },
    { title: 'On Leave', value: '3', icon: <SmileIcon />, color: '#ff9800' },
    { title: 'Onboarding', value: '2', icon: <GridIcon />, color: '#9c27b0' }
  ];

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: '#f8fafc' }}>
      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: 280,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: 280,
            boxSizing: 'border-box',
            background: 'white',
            borderRight: '1px solid #e5e7eb'
          },
        }}
      >
        <Box sx={{ p: 3, borderBottom: '1px solid #e5e7eb' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ 
              width: 32, 
              height: 32, 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {/* <Typography sx={{ color: 'white', fontWeight: 700, fontSize: '1.2rem' }}>
                H
              </Typography> */}
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a1a1a' }}>
              ESDS
            </Typography>
          </Box>
        </Box>

        <List sx={{ pt: 2 }}>
          {menuItems.map((item, index) => (
            <Box key={index}>
              <ListItem disablePadding>
                {item.path ? (
                  <Link to={item.path} style={{ textDecoration: 'none', width: '100%' }}>
                    <ListItemButton
                      sx={{
                        mx: 2,
                        borderRadius: 2,
                        mb: 0.5,
                        backgroundColor: item.active ? '#fef2f2' : 'transparent',
                        '&:hover': {
                          backgroundColor: '#fef2f2',
                        },
                      }}
                    >
                      <ListItemIcon sx={{ 
                        color: item.active ? '#dc2626' : '#6b7280',
                        minWidth: 40
                      }}>
                        {item.icon}
                      </ListItemIcon>
                      <ListItemText 
                        primary={item.text} 
                        sx={{ 
                          '& .MuiTypography-root': {
                            color: item.active ? '#dc2626' : '#374151',
                            fontWeight: item.active ? 600 : 400
                          }
                        }}
                      />
                    </ListItemButton>
                  </Link>
                ) : (
                  <ListItemButton
                    sx={{
                      mx: 2,
                      borderRadius: 2,
                      mb: 0.5,
                      backgroundColor: item.active ? '#fef2f2' : 'transparent',
                      '&:hover': {
                        backgroundColor: '#fef2f2',
                      },
                    }}
                  >
                    <ListItemIcon sx={{ 
                      color: item.active ? '#dc2626' : '#6b7280',
                      minWidth: 40
                    }}>
                      {item.icon}
                    </ListItemIcon>
                    <ListItemText 
                      primary={item.text} 
                      sx={{ 
                        '& .MuiTypography-root': {
                          color: item.active ? '#dc2626' : '#374151',
                          fontWeight: item.active ? 600 : 400
                        }
                      }}
                    />
                  </ListItemButton>
                )}
                {item.subItems && (
                  <List sx={{ pl: 4 }}>
                    {item.subItems.map((subItem, subIndex) => (
                      <ListItem key={subIndex} disablePadding>
                        <ListItemButton
                          sx={{
                            borderRadius: 2,
                            mb: 0.5,
                            backgroundColor: subItem.active ? '#fef2f2' : 'transparent',
                            '&:hover': {
                              backgroundColor: '#fef2f2',
                            },
                          }}
                        >
                          <ListItemText 
                            primary={subItem.text} 
                            sx={{ 
                              '& .MuiTypography-root': {
                                color: subItem.active ? '#dc2626' : '#6b7280',
                                fontWeight: subItem.active ? 600 : 400,
                                fontSize: '0.875rem'
                              }
                            }}
                          />
                        </ListItemButton>
                      </ListItem>
                    ))}
                  </List>
                )}
              </ListItem>
            </Box>
          ))}
        </List>
      </Drawer>

      {/* Main Content */}
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Top Bar */}
        <AppBar 
          position="static" 
          elevation={0}
          sx={{ 
            background: 'white',
            borderBottom: '1px solid #e5e7eb'
          }}
        >
          <Toolbar>
            <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', gap: 2 }}>
              <Paper
                sx={{
                  p: '2px 4px',
                  display: 'flex',
                  alignItems: 'center',
                  width: 400,
                  background: '#f9fafb',
                  border: '1px solid #e5e7eb'
                }}
              >
                <SearchIcon sx={{ color: '#9ca3af', mr: 1 }} />
                <InputBase
                  sx={{ ml: 1, flex: 1 }}
                  placeholder="Search"
                />
              </Paper>
              <Typography sx={{ color: '#6b7280', fontSize: '0.875rem' }}>
                ⌘ P
              </Typography>
            </Box>
            <IconButton onClick={handleLogout} sx={{ color: '#6b7280' }}>
              <LogoutIcon />
            </IconButton>
          </Toolbar>
        </AppBar>

        {/* Dashboard Content */}
        <Box sx={{ p: 3, flexGrow: 1 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, color: '#1a1a1a', mb: 4 }}>
            Manage Employee
          </Typography>

          {/* Statistics Cards */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {statsCards.map((card, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card 
                  elevation={0}
                  sx={{ 
                    background: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: 3,
                    '&:hover': {
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                      transform: 'translateY(-2px)',
                      transition: 'all 0.2s ease'
                    }
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box>
                        <Typography variant="h4" sx={{ fontWeight: 700, color: '#1a1a1a', mb: 1 }}>
                          {card.value}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#6b7280' }}>
                          {card.title}
                        </Typography>
                      </Box>
                      <Box sx={{ 
                        color: card.color,
                        opacity: 0.8
                      }}>
                        {card.icon}
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Employee Table */}
          <EmployeeTable />
        </Box>
      </Box>
    </Box>
  );
}
