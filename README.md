# CICT Capstone UI Prototype: Inventory & Resource Dashboard

Welcome to your Capstone UI Prototype! This starter repository is pre-configured with **React, Vite, Tailwind CSS, Recharts**, and a **Mock Database Architecture** using `localStorage`.

This template is specifically designed for Resource Management systems (e.g., Hardware Stores, Agricultural Warehouses, Equipment Rooms). It features Role-Based Access Control (RBAC) to separate management analytics from daily staff operations, and an automated transaction ledger to track all stock movements.

## Step 1: Installation & Setup

1. **Create Your Repository:** Click the green **"Use this template"** button at the top of this GitHub repository to create a copy in your own group's account.

2. **Clone to Your Machine:** Open your terminal and run:
   ```bash
   git clone [paste-your-new-repo-url-here]

3. **Open in VS Code:** Open the newly cloned folder in VS Code.

4. **Install Dependencies:** Open the VS Code Integrated Terminal (Ctrl + ~). Ensure your terminal path is inside the project folder, then run:

Bash
npm install
(Note: This installs all core React packages, plus recharts for the analytics dashboard).

## Step 2: Running the Server

1. **Start the Development Server:** Run the following command in your terminal:

Bash
npm run dev

2. **View the Application:** Hover over or click the http://localhost:5173 link in your terminal to open the template in your browser.

## Step 3: Testing the System Flow & Security

To understand how the application handles different employee levels, test the system using the built-in mock accounts (admin@system.com / admin123 and staff@system.com / staff123).

1. **Log In as Warehouse Staff:** Click "Login" in the top right and sign in using the Staff Account credentials.

2. **Observe Restrictions:** Notice that you cannot see the Dashboard or Logs in the navigation bar. You also cannot delete items or add new ones.

3. **Log a Transaction:** On the Inventory page, click the blue "Stock In" (Arrow Down) button on any item. Type 50 into the prompt and press OK. Your stock will increase.

4. **Log Out:** Click the red Logout button to clear your session.

5. **Log In as Admin:** Log back in using the Admin Account credentials.

6. **View the Analytics:** You will be immediately directed to the Dashboard. Notice how the Total Asset Value and the Bar Chart have updated based on the stock the staff member just added.

7. **Verify the Audit Trail:** Click "Logs" in the navigation bar. You will see a permanent record showing the exact date, time, and that the "Warehouse Staff" was the one who added the 50 items.

## Step 4: Customizing Your Template

Now that the security boundaries and charts are working, customize the architecture for your specific capstone title.

1. **Change the Inventory:** Open src/api/inventoryService.js and replace the default items with the specific equipment, tools, or products your capstone client manages.

2. **Adjust the Warning Levels:** In that same file, adjust the minStock property for your items. If an item drops below this number, it will turn red on the inventory table and trigger an alert on the Admin Dashboard.

3. **Customize the Charts:** Open src/pages/Dashboard.jsx. You can change the colors of the Recharts bar graph, or visit recharts.org to learn how to change it into a Pie Chart or Line Graph based on what your panel requires!