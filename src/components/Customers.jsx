import React, { useEffect, useState } from "react";
import { FaSearch, FaPlus, FaEdit, FaTrash, FaTimes } from "react-icons/fa";

const defaultCustomers = [
  {
    id: 1,
    name: "Rajesh Kumar",
    phone: "+91 98765 43210",
    email: "rajesh@email.com",
    purchases: "₹45,280",
  },
  {
    id: 2,
    name: "Priya Sharma",
    phone: "+91 98765 43210",
    email: "priya@email.com",
    purchases: "₹32,150",
  },
];

const emptyForm = {
  name: "",
  phone: "",
  email: "",
  purchases: "",
};

const Customers = () => {
  const [customers, setCustomers] = useState(() => {
    const saved = JSON.parse(localStorage.getItem("customers"));
    return saved && saved.length > 0 ? saved : defaultCustomers;
  });

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    localStorage.setItem("customers", JSON.stringify(customers));
  }, [customers]);

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(search.toLowerCase()) ||
      customer.phone.toLowerCase().includes(search.toLowerCase()) ||
      customer.email.toLowerCase().includes(search.toLowerCase())
  );

  const openAddModal = () => {
    setFormData(emptyForm);
    setEditId(null);
    setShowModal(true);
  };

  const openEditModal = (customer) => {
    setFormData(customer);
    setEditId(customer.id);
    setShowModal(true);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setCustomers(
        customers.map((customer) =>
          customer.id === editId
            ? { ...formData, id: editId }
            : customer
        )
      );
    } else {
      setCustomers([
        ...customers,
        {
          ...formData,
          id: Date.now(),
          purchases: formData.purchases || "₹0",
        },
      ]);
    }

    setShowModal(false);
    setEditId(null);
    setFormData(emptyForm);
  };

  const deleteCustomer = (id) => {
    const confirmDelete = window.confirm("Delete this customer?");

    if (confirmDelete) {
      setCustomers(customers.filter((customer) => customer.id !== id));
    }
  };

  return (
    <div className="customers-page">
      <div className="page-header">
        <h1>Customers</h1>
        <p>Manage your customer database</p>
      </div>

      <div className="search-section">
        <div className="search-box">
          <FaSearch className="search-icon" />

          <input
            type="text"
            placeholder="Search customer by name, phone or email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button className="add-btn" onClick={openAddModal}>
          <FaPlus />
          Add Customer
        </button>
      </div>

      <div className="table-wrapper">
        <table className="product-table">
          <thead>
            <tr>
              <th>Customer Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Total Purchases</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredCustomers.map((customer) => (
              <tr key={customer.id}>
                <td>{customer.name}</td>
                <td>{customer.phone}</td>
                <td>{customer.email}</td>
                <td>{customer.purchases}</td>

                <td className="action-buttons">
                  <button
                    className="edit-btn"
                    onClick={() => openEditModal(customer)}
                  >
                    <FaEdit />
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteCustomer(customer.id)}
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}

            {filteredCustomers.length === 0 && (
              <tr>
                <td colSpan="5" className="empty-table">
                  No customers found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <button className="modal-close" onClick={() => setShowModal(false)}>
              <FaTimes />
            </button>

            <h2>{editId ? "Edit Customer" : "Add Customer"}</h2>

            <form onSubmit={handleSubmit} className="modal-form">
              <input
                type="text"
                name="name"
                placeholder="Customer Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
              />

              <input
                type="text"
                name="purchases"
                placeholder="Total Purchases eg: ₹5000"
                value={formData.purchases}
                onChange={handleChange}
              />

              <button type="submit">
                {editId ? "Update Customer" : "Save Customer"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Customers;