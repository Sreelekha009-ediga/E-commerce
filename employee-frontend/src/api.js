import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:7000', // Your backend
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// Auth API functions
export const authAPI = {
  login: (data) => API.post('/auth/login', data),
  signup: (data) => API.post('/auth/signup', data),
  setupAdmin: (data) => API.post('/auth/setup/admin', data)
};

// Product API functions
export const productAPI = {
  getAll: (params) => API.get('/products', { params }),
  getById: (id) => API.get(`/products/${id}`),
  create: (data) => API.post('/products', data),
  update: (id, data) => API.put(`/products/${id}`, data),
  delete: (id) => API.delete(`/products/${id}`)
};

// Category API functions
export const categoryAPI = {
  getAll: (params) => API.get('/categories', { params }),
  getById: (id) => API.get(`/categories/${id}`),
  create: (data) => API.post('/categories', data),
  update: (id, data) => API.put(`/categories/${id}`, data),
  delete: (id) => API.delete(`/categories/${id}`),
  getProducts: (id) => API.get(`/categories/${id}/products`)
};

// Employee API functions
export const employeeAPI = {
  getAll: () => API.get('/employees'),
  getById: (id) => API.get(`/employees/${id}`),
  create: (data) => API.post('/employees', data),
  update: (id, data) => API.put(`/employees/${id}`, data),
  delete: (id) => API.delete(`/employees/${id}`)
};

// Admin API functions
export const adminAPI = {
  getAllUsers: () => API.get('/admin/users'),
  getUserById: (id) => API.get(`/admin/users/${id}`),
  updateUser: (id, data) => API.put(`/admin/users/${id}`, data),
  resetUserPassword: (id, data) => API.put(`/admin/users/${id}/reset-password`, data),
  deleteUser: (id) => API.delete(`/admin/users/${id}`),
  createAdmin: (data) => API.post('/auth/admin/signup', data)
};

export default API;
