import React, { useEffect, useState } from "react";

import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Products from "./components/Products";
import Customers from "./components/Customers";
import Billing from "./components/Billing";
import Invoices from "./components/Invoices";
import Settings from "./components/Settings";

const defaultProducts = [
  { id: 1, name: "Rice (1kg)", sku: "RIC001", price: 90, stock: 150, gst: 5 },
  { id: 2, name: "Milk (1L)", sku: "MLK001", price: 40, stock: 80, gst: 5 },
  { id: 3, name: "Bread", sku: "BRD001", price: 50, stock: 120, gst: 5 },
];

const defaultSettings = {
  shopName: "RetailFlow",
  ownerName: "Retail Shop",
  phone: "+91 98765 43210",
  email: "shop@example.com",
  address: "123 Market Street, City, State 400001",
  gstNumber: "22AAAAA0000A1Z5",
  defaultGst: "5",
  invoicePrefix: "INV",
  template: "classic",
  voiceBilling: true,
  autoSave: true,
  appearance: "light",
  logo: "",
};

const App = () => {
  const [activePage, setActivePage] = useState("Dashboard");

  const [products, setProducts] = useState(() => {
    return JSON.parse(localStorage.getItem("products")) || defaultProducts;
  });

  const [customers, setCustomers] = useState(() => {
    return JSON.parse(localStorage.getItem("customers")) || [];
  });

  const [invoices, setInvoices] = useState(() => {
    return JSON.parse(localStorage.getItem("invoices")) || [];
  });

  const [settings, setSettings] = useState(() => {
    return JSON.parse(localStorage.getItem("settings")) || defaultSettings;
  });

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("customers", JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem("invoices", JSON.stringify(invoices));
  }, [invoices]);

  useEffect(() => {
    localStorage.setItem("settings", JSON.stringify(settings));
  }, [settings]);

  const renderPage = () => {
    switch (activePage) {
      case "Dashboard":
        return (
          <Dashboard
            products={products}
            customers={customers}
            invoices={invoices}
            setActivePage={setActivePage}
          />
        );

      case "Products":
        return (
          <Products
            products={products}
            setProducts={setProducts}
          />
        );

      case "Customers":
        return (
          <Customers
            customers={customers}
            setCustomers={setCustomers}
          />
        );

      case "Billing":
        return (
          <Billing
            products={products}
            setProducts={setProducts}
            customers={customers}
            setCustomers={setCustomers}
            invoices={invoices}
            setInvoices={setInvoices}
            settings={settings}
          />
        );

      case "Invoices":
        return (
          <Invoices
            invoices={invoices}
            setInvoices={setInvoices}
            settings={settings}
          />
        );

      case "Settings":
        return (
          <Settings
            settings={settings}
            setSettings={setSettings}
          />
        );

      default:
        return (
          <Dashboard
            products={products}
            customers={customers}
            invoices={invoices}
            setActivePage={setActivePage}
          />
        );
    }
  };

  return (
    <div className={`app ${settings.appearance === "dark" ? "dark-mode" : ""}`}>
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
};

export default App;