import React, { useEffect, useState } from "react";
import { FaSearch, FaEye, FaTrash, FaPrint, FaTimes } from "react-icons/fa";

const defaultInvoices = [
  {
    id: "INV-2026-001",
    customer: "Rajesh Kumar",
    amount: "₹4,280",
    date: "20/3/2026",
    status: "Paid",
    items: [{ id: 1, name: "Rice (1kg)", qty: 1, price: 90 }],
    subtotal: 90,
    discount: 0,
    gstAmount: 4.5,
    grandTotal: 94.5,
  },
];

const Invoices = () => {
  const [invoices, setInvoices] = useState(() => {
    const saved = JSON.parse(localStorage.getItem("invoices"));
    return saved && saved.length > 0 ? saved : defaultInvoices;
  });

  const [search, setSearch] = useState("");
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  useEffect(() => {
    localStorage.setItem("invoices", JSON.stringify(invoices));
  }, [invoices]);

  const filteredInvoices = invoices.filter(
    (invoice) =>
      invoice.id.toLowerCase().includes(search.toLowerCase()) ||
      invoice.customer.toLowerCase().includes(search.toLowerCase()) ||
      invoice.status.toLowerCase().includes(search.toLowerCase())
  );

  const deleteInvoice = (id) => {
    const confirmDelete = window.confirm("Delete this invoice?");

    if (confirmDelete) {
      setInvoices(invoices.filter((invoice) => invoice.id !== id));
    }
  };

  const printInvoice = () => {
    window.print();
  };

  return (
    <div className="invoices-page">
      <div className="page-header">
        <h1>Invoices</h1>
        <p>View and manage all generated invoices</p>
      </div>

      <div className="search-section">
        <div className="search-box">
          <FaSearch className="search-icon" />

          <input
            type="text"
            placeholder="Search invoice by ID, customer or status"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="table-wrapper">
        <table className="product-table">
          <thead>
            <tr>
              <th>Invoice ID</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredInvoices.map((invoice) => (
              <tr key={invoice.id}>
                <td>{invoice.id}</td>
                <td>{invoice.customer}</td>
                <td>{invoice.amount}</td>
                <td>{invoice.date}</td>

                <td>
                  <span
                    className={
                      invoice.status === "Paid"
                        ? "status paid"
                        : "status pending"
                    }
                  >
                    {invoice.status}
                  </span>
                </td>

                <td className="action-buttons">
                  <button
                    className="view-btn"
                    onClick={() => setSelectedInvoice(invoice)}
                  >
                    <FaEye />
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteInvoice(invoice.id)}
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}

            {filteredInvoices.length === 0 && (
              <tr>
                <td colSpan="6" className="empty-table">
                  No invoices found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selectedInvoice && (
        <div className="invoice-modal">
          <div className="invoice-preview">
            <button
              className="invoice-close"
              onClick={() => setSelectedInvoice(null)}
            >
              <FaTimes />
            </button>

            <div className="invoice-header-preview">
              <div>
                <h2 className="invoice-logo">
                  Retail<span>Flow</span>
                </h2>

                <p>Smart retail billing</p>

                <div className="shop-details">
                  <p>123 Market Street</p>
                  <p>City, State 400001</p>
                  <p>Phone: +91 98765 43210</p>
                  <p>GST: 22AAAAA0000A1Z5</p>
                </div>
              </div>

              <div className="invoice-meta">
                <h2>INVOICE</h2>

                <p>Invoice No:</p>
                <h4>{selectedInvoice.id}</h4>

                <p>Date:</p>
                <h4>{selectedInvoice.date}</h4>

                <p>Customer Details:</p>
                <h4>{selectedInvoice.customer}</h4>
              </div>
            </div>

            <table className="preview-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Total</th>
                </tr>
              </thead>

              <tbody>
                {selectedInvoice.items.map((item) => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.qty}</td>
                    <td>₹{item.price}</td>
                    <td>₹{item.price * item.qty}</td>
                  </tr>
                ))}

                <tr>
                  <td></td>
                  <td></td>
                  <td className="summary-label">Subtotal:</td>
                  <td>₹{selectedInvoice.subtotal}</td>
                </tr>

                <tr>
                  <td></td>
                  <td></td>
                  <td className="summary-label">Discount:</td>
                  <td>{selectedInvoice.discount}</td>
                </tr>

                <tr>
                  <td></td>
                  <td></td>
                  <td className="summary-label">GST:</td>
                  <td>₹{selectedInvoice.gstAmount.toFixed(2)}</td>
                </tr>

                <tr className="preview-total">
                  <td></td>
                  <td></td>
                  <td>Grand Total</td>
                  <td>₹{selectedInvoice.grandTotal.toFixed(2)}</td>
                </tr>
              </tbody>
            </table>

            <div className="invoice-actions">
              <button className="print-invoice" onClick={printInvoice}>
                <FaPrint />
                Print
              </button>

              <button
                className="close-invoice"
                onClick={() => setSelectedInvoice(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Invoices;