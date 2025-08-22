import React, { useState } from 'react';
import {
  Box,
  Typography,
  Container,
  Breadcrumbs,
  Link
} from '@mui/material';
import { Home as HomeIcon, Inventory as InventoryIcon } from '@mui/icons-material';
import ProductTable from '../components/ProductTable';
import ProductModal from '../components/ProductModal';

export default function Products() {
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleAddProduct = () => {
    setSelectedProduct(null);
    setProductModalOpen(true);
  };

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setProductModalOpen(true);
  };

  const handleModalClose = () => {
    setProductModalOpen(false);
    setSelectedProduct(null);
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
            <InventoryIcon sx={{ mr: 0.5 }} fontSize="inherit" />
            Products
          </Link>
        </Breadcrumbs>

      {/* Page Header */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          Products Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage your product inventory, categories, and pricing
        </Typography>
      </Box>

      {/* Products Table */}
      <ProductTable
        onAdd={handleAddProduct}
        onEdit={handleEditProduct}
        key={refreshTrigger} // Force re-render when data changes
      />

        {/* Product Modal */}
        <ProductModal
          open={productModalOpen}
          onClose={handleModalClose}
          product={selectedProduct}
          onSuccess={handleSuccess}
        />
      </Container>
    </Box>
  );
}
