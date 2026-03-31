import { useState, useEffect } from 'react';
import { getTransactions } from '../api/inventoryService';
import { ArrowDownToLine, ArrowUpFromLine } from 'lucide-react';

const TransactionsLog = () => {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    // Fetch the logs when the page loads
    setTransactions(getTransactions());
  }, []);

  return (
    <div className="container mx-auto p-6 max-w-5xl">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">System Transaction Logs</h1>
      
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        {transactions.length === 0 ? (
          <div className="p-8 text-center text-gray-500 bg-gray-50">
            No stock movements have been recorded yet.
          </div>
        ) : (
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="p-4 text-sm font-bold text-gray-600">Date & Time</th>
                <th className="p-4 text-sm font-bold text-gray-600">Action Type</th>
                <th className="p-4 text-sm font-bold text-gray-600">Item Details</th>
                <th className="p-4 text-sm font-bold text-gray-600">Quantity</th>
                <th className="p-4 text-sm font-bold text-gray-600">Performed By</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {transactions.map(txn => (
                <tr key={txn.id} className="hover:bg-gray-50">
                  <td className="p-4 text-sm text-gray-600">{txn.date}</td>
                  <td className="p-4">
                    {txn.type === 'IN' ? (
                      <span className="flex items-center gap-1 text-xs font-bold bg-blue-100 text-blue-700 px-2 py-1 rounded w-max">
                        <ArrowDownToLine size={14} /> STOCK IN
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-xs font-bold bg-orange-100 text-orange-700 px-2 py-1 rounded w-max">
                        <ArrowUpFromLine size={14} /> STOCK OUT
                      </span>
                    )}
                  </td>
                  <td className="p-4">
                    <p className="font-bold text-gray-800">{txn.itemName}</p>
                    <p className="text-xs font-mono text-gray-500">{txn.itemId}</p>
                  </td>
                  <td className="p-4 font-bold text-gray-800">
                    {txn.type === 'IN' ? '+' : '-'}{txn.qty}
                  </td>
                  <td className="p-4 text-sm font-medium text-gray-700">{txn.user}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default TransactionsLog;