import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Typography,
  Alert,
  CircularProgress
} from '@mui/material';
import { productAPI, categoryAPI } from '../api';

export default function ProductModal({ open, onClose, product, onSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    sku: '',
    imageUrl: '',
    categoryId: ''
  });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchCategories();
    if (product) {
      setFormData({
        name: product.name || '',
        description: product.description || '',
        price: product.price || '',
        stock: product.stock || '',
        sku: product.sku || '',
        imageUrl: product.imageUrl || '',
        categoryId: product.categoryId || ''
      });
    } else {
      setFormData({
        name: '',
        description: '',
        price: '',
        stock: '',
        sku: '',
        imageUrl: '',
        categoryId: ''
      });
    }
    setError('');
    setErrors({});
  }, [product, open]);

  const fetchCategories = async () => {
    try {
      const response = await categoryAPI.getAll({ limit: 100 }); // Get all categories for dropdown
      setCategories(response.data.categories || response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required';
    }

    if (!formData.price || parseFloat(formData.price) <= 0) {
      newErrors.price = 'Valid price is required';
    }

    if (!formData.stock || parseInt(formData.stock) < 0) {
      newErrors.stock = 'Valid stock quantity is required';
    }

    if (!formData.sku.trim()) {
      newErrors.sku = 'SKU is required';
    }

    if (!formData.categoryId) {
      newErrors.categoryId = 'Category is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      const submitData = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock)
      };

      if (product) {
        await productAPI.update(product.id, submitData);
      } else {
        await productAPI.create(submitData);
      }

      onSuccess();
      onClose();
    } catch (error) {
      setError(error.response?.data?.error || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field) => (event) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.value
    }));
    
    // Clear field error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const generateSKU = () => {
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.random().toString(36).substring(2, 5).toUpperCase();
    const sku = `SKU-${timestamp}-${random}`;
    setFormData(prev => ({ ...prev, sku }));
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        {product ? 'Edit Product' : 'Add New Product'}
      </DialogTitle>
      
      <form onSubmit={handleSubmit}>
        <DialogContent>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
            <TextField
              label="Product Name"
              value={formData.name}
              onChange={handleChange('name')}
              fullWidth
              required
              error={!!errors.name}
              helperText={errors.name}
              sx={{ gridColumn: 'span 2' }}
            />

            <TextField
              label="Description"
              value={formData.description}
              onChange={handleChange('description')}
              fullWidth
              multiline
              rows={3}
              sx={{ gridColumn: 'span 2' }}
            />

            <TextField
              label="Price"
              type="number"
              value={formData.price}
              onChange={handleChange('price')}
              fullWidth
              required
              error={!!errors.price}
              helperText={errors.price}
              InputProps={{
                startAdornment: <Typography variant="body2">$</Typography>
              }}
            />

            <TextField
              label="Stock Quantity"
              type="number"
              value={formData.stock}
              onChange={handleChange('stock')}
              fullWidth
              required
              error={!!errors.stock}
              helperText={errors.stock}
            />

            <FormControl fullWidth required error={!!errors.categoryId}>
              <InputLabel>Category</InputLabel>
              <Select
                value={formData.categoryId}
                onChange={handleChange('categoryId')}
                label="Category"
              >
                {categories.map((category) => (
                  <MenuItem key={category.id} value={category.id}>
                    {category.name}
                  </MenuItem>
                ))}
              </Select>
              {errors.categoryId && (
                <Typography variant="caption" color="error">
                  {errors.categoryId}
                </Typography>
              )}
            </FormControl>

            <Box sx={{ display: 'flex', gap: 1 }}>
              <TextField
                label="SKU"
                value={formData.sku}
                onChange={handleChange('sku')}
                fullWidth
                required
                error={!!errors.sku}
                helperText={errors.sku}
              />
              <Button
                variant="outlined"
                onClick={generateSKU}
                sx={{ minWidth: 'auto', px: 2 }}
              >
                Generate
              </Button>
            </Box>

            <TextField
              label="Image URL"
              value={formData.imageUrl}
              onChange={handleChange('imageUrl')}
              fullWidth
              placeholder="https://example.com/image.jpg"
            />
          </Box>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={loading}
            startIcon={loading && <CircularProgress size={20} />}
          >
            {loading ? 'Saving...' : (product ? 'Update Product' : 'Add Product')}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
