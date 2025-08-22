import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Categories from './pages/Categories';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminSetup from './pages/AdminSetup';

function App() {
  const isLoggedIn = !!localStorage.getItem('token');
  const isAdmin = localStorage.getItem('isAdmin') === 'true';

  // Admin route guard
  const AdminRoute = ({ children }) => {
    if (!isLoggedIn) return <Navigate to="/" />;
    if (!isAdmin) return <Navigate to="/dashboard" />;
    return children;
  };

  // User route guard
  const UserRoute = ({ children }) => {
    if (!isLoggedIn) return <Navigate to="/" />;
    return children;
  };

  return (
    <Routes>
      <Route path="/" element={isLoggedIn ? (isAdmin ? <Navigate to="/admin/dashboard" /> : <Navigate to="/dashboard" />) : <Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/admin-setup" element={<AdminSetup />} />
      
      {/* User routes */}
      <Route path="/dashboard" element={<UserRoute><Dashboard /></UserRoute>} />
      <Route path="/products" element={<UserRoute><Products /></UserRoute>} />
      <Route path="/categories" element={<UserRoute><Categories /></UserRoute>} />
      
      {/* Admin routes */}
      <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
      <Route path="/admin/users" element={<AdminRoute><AdminUsers /></AdminRoute>} />
    </Routes>
  );
}

export default App;
