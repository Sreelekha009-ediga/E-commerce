import React, { useState } from 'react';
import {
  Box,
  Typography,
  Container,
  Breadcrumbs,
  Link
} from '@mui/material';
import { Home as HomeIcon, Category as CategoryIcon } from '@mui/icons-material';
import CategoryTable from '../components/CategoryTable';
import CategoryModal from '../components/CategoryModal';

export default function Categories() {
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleAddCategory = () => {
    setSelectedCategory(null);
    setCategoryModalOpen(true);
  };

  const handleEditCategory = (category) => {
    setSelectedCategory(category);
    setCategoryModalOpen(true);
  };

  const handleModalClose = () => {
    setCategoryModalOpen(false);
    setSelectedCategory(null);
  };

  const handleSuccess = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      background: '#f8fafc',
      py: 3 
    }}>
      <Container maxWidth="xl">
        {/* Breadcrumbs */}
        <Breadcrumbs sx={{ mb: 3 }}>
          <Link
            color="inherit"
            href="/dashboard"
            sx={{ display: 'flex', alignItems: 'center' }}
          >
            <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
            Dashboard
          </Link>
          <Link
            color="inherit"
            sx={{ display: 'flex', alignItems: 'center' }}
          >
            <CategoryIcon sx={{ mr: 0.5 }} fontSize="inherit" />
            Categories
          </Link>
        </Breadcrumbs>

      {/* Page Header */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          Categories Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Organize your products with categories and subcategories
        </Typography>
      </Box>

      {/* Categories Table */}
      <CategoryTable
        onAdd={handleAddCategory}
        onEdit={handleEditCategory}
        key={refreshTrigger} // Force re-render when data changes
      />

        {/* Category Modal */}
        <CategoryModal
          open={categoryModalOpen}
          onClose={handleModalClose}
          category={selectedCategory}
          onSuccess={handleSuccess}
        />
      </Container>
    </Box>
  );
}
