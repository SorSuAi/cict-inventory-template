import { useState, useEffect, useContext } from 'react';
import { getInventory, deleteItem, logTransaction, saveItem } from '../api/inventoryService';
import { AuthContext } from '../context/AuthContext';
import { Search, Plus, Trash2, Edit, ArrowDownToLine, ArrowUpFromLine } from 'lucide-react';

const InventoryList = () => {
  const { user } = useContext(AuthContext);
  const [inventory, setInventory] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => setInventory(getInventory()), []);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      setInventory(deleteItem(id));
    }
  };

  const handleStockUpdate = (item, type) => {
    const qtyStr = prompt(`Enter quantity to Stock ${type} for ${item.name}:`);
    const qty = parseInt(qtyStr);
    
    if (qty && qty > 0) {
      if (type === 'OUT' && qty > item.quantity) return alert("Not enough stock!");
      
      const newQty = type === 'IN' ? item.quantity + qty : item.quantity - qty;
      const updatedItem = { ...item, quantity: newQty };
      
      setInventory(saveItem(updatedItem)); // Save to inventory
      logTransaction(item.id, item.name, type, qty, user.name); // Log the action
    }
  };

  const filtered = inventory.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Inventory Management</h1>
            {user.role === 'admin' && (
                <button className="bg-emerald-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-emerald-700 font-bold">
                    <Plus size={20} /> Add New Item
                </button>
                )}
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm border mb-6 flex items-center gap-2">
        <Search className="text-gray-400" />
        <input 
          type="text" placeholder="Search by Item Name or ID..." 
          value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 outline-none p-1"
        />
      </div>

      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4 text-sm font-bold text-gray-600">Item ID / Name</th>
              <th className="p-4 text-sm font-bold text-gray-600">Category</th>
              <th className="p-4 text-sm font-bold text-gray-600">Stock Level</th>
              <th className="p-4 text-sm font-bold text-gray-600">Price</th>
              <th className="p-4 text-sm font-bold text-gray-600 text-center">Quick Action</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filtered.map(item => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="p-4">
                  <p className="font-bold text-gray-800">{item.name}</p>
                  <p className="text-xs text-gray-500 font-mono">{item.id}</p>
                </td>
                <td className="p-4 text-sm text-gray-600">{item.category}</td>
                <td className="p-4">
                  <span className={`font-bold ${item.quantity <= item.minStock ? 'text-red-600' : 'text-emerald-600'}`}>
                    {item.quantity} units
                  </span>
                  {item.quantity <= item.minStock && <span className="ml-2 text-[10px] bg-red-100 text-red-700 px-2 py-1 rounded-full uppercase font-bold">Low</span>}
                </td>
                <td className="p-4 font-bold text-gray-700">₱{item.price}</td>
                <td className="p-4 flex items-center justify-center gap-2">
                  <button onClick={() => handleStockUpdate(item, 'IN')} className="p-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200" title="Stock In"><ArrowDownToLine size={16} /></button>
                  <button onClick={() => handleStockUpdate(item, 'OUT')} className="p-2 bg-orange-100 text-orange-700 rounded hover:bg-orange-200" title="Stock Out"><ArrowUpFromLine size={16} /></button>
                  {user.role === 'admin' && (
                        <button onClick={() => handleDelete(item.id)} className="p-2 bg-red-100 text-red-700 rounded hover:bg-red-200" title="Delete">
                        <Trash2 size={16} />
                        </button>
                    )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default InventoryList;