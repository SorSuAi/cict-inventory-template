const defaultItems = [
  { id: 'INV-001', name: "Welding Rods (Box)", category: "Consumables", quantity: 45, minStock: 10, price: 850 },
  { id: 'INV-002', name: "Angle Grinder Blade", category: "Tools", quantity: 8, minStock: 15, price: 250 },
  { id: 'INV-003', name: "Farm Tractor Oil (L)", category: "Maintenance", quantity: 20, minStock: 5, price: 400 },
];

export const getInventory = () => {
  const stored = localStorage.getItem('dashboard_inventory');
  if (stored) return JSON.parse(stored);
  localStorage.setItem('dashboard_inventory', JSON.stringify(defaultItems));
  return defaultItems;
};

export const saveItem = (item) => {
  const inventory = getInventory();
  if (item.id) {
    // Update existing
    const index = inventory.findIndex(i => i.id === item.id);
    inventory[index] = item;
  } else {
    // Create new
    item.id = `INV-${Math.floor(Math.random() * 10000)}`;
    inventory.push(item);
  }
  localStorage.setItem('dashboard_inventory', JSON.stringify(inventory));
  return inventory;
};

export const deleteItem = (id) => {
  const inventory = getInventory().filter(item => item.id !== id);
  localStorage.setItem('dashboard_inventory', JSON.stringify(inventory));
  return inventory;
};

// --- Transaction History Logic ---
export const getTransactions = () => {
  const stored = localStorage.getItem('dashboard_transactions');
  return stored ? JSON.parse(stored) : [];
};

export const logTransaction = (itemId, itemName, type, qty, user) => {
  const transactions = getTransactions();
  transactions.unshift({
    id: `TXN-${Date.now()}`,
    itemId,
    itemName,
    type, // 'IN' or 'OUT'
    qty,
    user,
    date: new Date().toLocaleString()
  });
  localStorage.setItem('dashboard_transactions', JSON.stringify(transactions));
};