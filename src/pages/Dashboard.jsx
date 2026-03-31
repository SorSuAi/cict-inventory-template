import { useState, useEffect } from 'react';
import { getInventory } from '../api/inventoryService';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Package, AlertTriangle, TrendingUp } from 'lucide-react';

const Dashboard = () => {
  const [inventory, setInventory] = useState([]);

  useEffect(() => {
    setInventory(getInventory());
  }, []);

  // Calculate Metrics
  const totalItems = inventory.length;
  const lowStockItems = inventory.filter(item => item.quantity <= item.minStock);
  const totalValue = inventory.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">System Analytics</h1>
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-l-4 border-l-blue-500 flex items-center justify-between">
          <div>
            <p className="text-gray-500 font-medium">Total Products</p>
            <p className="text-3xl font-bold text-gray-800">{totalItems}</p>
          </div>
          <Package size={40} className="text-blue-200" />
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-l-4 border-l-red-500 flex items-center justify-between">
          <div>
            <p className="text-gray-500 font-medium">Low Stock Alerts</p>
            <p className="text-3xl font-bold text-red-600">{lowStockItems.length}</p>
          </div>
          <AlertTriangle size={40} className="text-red-200" />
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-l-4 border-l-emerald-500 flex items-center justify-between">
          <div>
            <p className="text-gray-500 font-medium">Total Asset Value</p>
            <p className="text-3xl font-bold text-emerald-600">₱{totalValue.toLocaleString()}</p>
          </div>
          <TrendingUp size={40} className="text-emerald-200" />
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm border mb-8">
        <h2 className="text-xl font-bold mb-6 text-gray-800">Current Stock Levels</h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={inventory}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tick={{fontSize: 12}} />
              <YAxis />
              <Tooltip cursor={{fill: '#f3f4f6'}} />
              <Bar dataKey="quantity" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
export default Dashboard;