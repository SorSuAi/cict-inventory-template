import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/NavBar';
import LoginPage from './pages/LoginPages';
import Dashboard from './pages/Dashboard';
import InventoryList from './pages/InventoryList';
import TransactionsLog from './pages/TransactionsLog'; // 1. Import it here!

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-100">
          <Navbar />
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            
            {/* Protected Dashboard Routes */}
            <Route path="/" element={<ProtectedRoute requireAdmin={true}><Dashboard /></ProtectedRoute>} />
            <Route path="/inventory" element={<ProtectedRoute><InventoryList /></ProtectedRoute>} />
            
            {/* 2. Add the route right here! */}
            <Route path="/transactions" element={<ProtectedRoute><TransactionsLog /></ProtectedRoute>} />
            
            {/* If they type a random URL, send them back to the dashboard */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}
export default App;