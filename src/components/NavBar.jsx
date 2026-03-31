import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, History, LogOut } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null; // Hide navbar entirely if not logged in

  return (
    <nav className="bg-emerald-800 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2 text-xl font-bold">
          {/* Find this line in your Navbar.jsx */}
                {user.role === 'admin' && (
                <Link to="/" className="flex items-center gap-1 hover:text-emerald-200">
                    <LayoutDashboard size={18}/> Dashboard
                </Link>
                )}
          <span>ResourceDash</span>
        </div>
        
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-1 hover:text-emerald-200"><LayoutDashboard size={18}/> Dashboard</Link>
          <Link to="/inventory" className="flex items-center gap-1 hover:text-emerald-200"><Package size={18}/> Inventory</Link>
          <Link to="/transactions" className="flex items-center gap-1 hover:text-emerald-200"><History size={18}/> Logs</Link>
          
          <div className="border-l border-emerald-600 pl-6 flex items-center gap-4">
            <span className="text-sm font-medium bg-emerald-900 px-3 py-1 rounded-full">{user.name}</span>
            <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded text-sm font-bold hover:bg-red-600 transition flex items-center gap-1">
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;