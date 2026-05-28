import React from "react";
import {
  FaThLarge,
  FaBoxOpen,
  FaUsers,
  FaFileInvoiceDollar,
  FaReceipt,
  FaCog,
  FaShoppingCart,
} from "react-icons/fa";

const Sidebar = ({ activePage, setActivePage }) => {
  const menuItems = [
    { name: "Dashboard", icon: <FaThLarge /> },
    { name: "Products", icon: <FaBoxOpen /> },
    { name: "Customers", icon: <FaUsers /> },
    { name: "Billing", icon: <FaFileInvoiceDollar /> },
    { name: "Invoices", icon: <FaReceipt /> },
    { name: "Settings", icon: <FaCog /> },
  ];

  return (
    <aside className="sidebar">
      <div className="logo-box">
        <div className="logo-icon">
          <FaShoppingCart />
        </div>

        <div>
          <h2>
            Retail<span>Flow</span>
          </h2>
          <p>Smart retail billing</p>
        </div>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <button
            key={item.name}
            className={
              activePage === item.name
                ? "sidebar-link active"
                : "sidebar-link"
            }
            onClick={() => setActivePage(item.name)}
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span>{item.name}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-avatar">Rs</div>

        <div>
          <h4>Retail Shop</h4>
          <p>Owner</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;