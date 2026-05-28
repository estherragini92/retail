import React from "react";
import {
  FaChartLine,
  FaFileInvoice,
  FaBoxOpen,
  FaUsers,
  FaPlus,
} from "react-icons/fa";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const Dashboard = ({
  products,
  customers,
  invoices,
  setActivePage,
}) => {
  const totalRevenue = invoices.reduce(
    (sum, invoice) => sum + Number(invoice.grandTotal || 0),
    0
  );

  const totalStock = products.reduce(
    (sum, product) => sum + Number(product.stock || 0),
    0
  );

  const productData = products.map((product) => ({
    name: product.name,
    stock: Number(product.stock || 0),
  }));

  const revenueData =
    invoices.length > 0
      ? invoices.slice(-6).map((invoice, index) => ({
          day: `INV ${index + 1}`,
          revenue: Number(invoice.grandTotal || 0),
        }))
      : [
          { day: "No Data", revenue: 0 },
        ];

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Welcome back! Here's your business overview.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon green">
              <FaChartLine />
            </div>
          </div>

          <h2>₹{totalRevenue.toFixed(2)}</h2>
          <p>Total Sales</p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon orange">
              <FaFileInvoice />
            </div>
          </div>

          <h2>{invoices.length}</h2>
          <p>Total Invoices</p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon blue">
              <FaBoxOpen />
            </div>
          </div>

          <h2>{products.length}</h2>
          <p>Products</p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon purple">
              <FaUsers />
            </div>
          </div>

          <h2>{customers.length}</h2>
          <p>Customers</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon blue">
              <FaBoxOpen />
            </div>
          </div>

          <h2>{totalStock}</h2>
          <p>Total Stock</p>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h2>Revenue From Latest Invoices</h2>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />

              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#4f9d24"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h2>Product Stock</h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={productData} layout="vertical">
              <XAxis type="number" />
              <YAxis type="category" dataKey="name" />
              <Tooltip />

              <Bar
                dataKey="stock"
                fill="#ff9800"
                radius={[0, 10, 10, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>

        <div className="action-grid">
          <div
            className="action-card"
            onClick={() => setActivePage("Billing")}
          >
            <div className="action-icon green">
              <FaPlus />
            </div>

            <div>
              <h3>Create Invoice</h3>
              <p>Go to Billing page</p>
            </div>
          </div>

          <div
            className="action-card"
            onClick={() => setActivePage("Products")}
          >
            <div className="action-icon orange">
              <FaBoxOpen />
            </div>

            <div>
              <h3>Add Product</h3>
              <p>Manage inventory</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;