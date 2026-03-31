import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { user } = useContext(AuthContext);

  if (!user) return <Navigate to="/login" replace />;
  
  // If a staff member tries to access an admin page, send them to the inventory!
  if (requireAdmin && user.role !== 'admin') {
    return <Navigate to="/inventory" replace />;
  }

  return children;
};

export default ProtectedRoute;