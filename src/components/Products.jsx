import React, { useState } from "react";
import { FaSearch, FaPlus, FaEdit, FaTrash, FaTimes } from "react-icons/fa";

const defaultProducts = [
  { id: 1, name: "Rice (1kg)", sku: "RIC001", price: 85, stock: 150, gst: 5 },
  { id: 2, name: "Milk (1L)", sku: "MLK001", price: 65, stock: 80, gst: 5 },
  { id: 3, name: "Bread", sku: "BRD001", price: 40, stock: 120, gst: 5 },
  { id: 4, name: "Tea Powder", sku: "TEA001", price: 180, stock: 65, gst: 12 },
];

const emptyForm = {
  name: "",
  sku: "",
  price: "",
  stock: "",
  gst: "",
};

const Products = ({ products, setProducts }) => {
  
  const [search, setSearch] = useState("");
  const [formData, setFormData] = useState(emptyForm);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);


  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.sku.toLowerCase().includes(search.toLowerCase())
  );

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const openAddModal = () => {
    setFormData(emptyForm);
    setEditId(null);
    setShowModal(true);
  };

  const openEditModal = (product) => {
    setFormData(product);
    setEditId(product.id);
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const productData = {
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock),
      gst: Number(formData.gst),
    };

    if (editId) {
      setProducts(
        products.map((product) =>
          product.id === editId ? { ...productData, id: editId } : product
        )
      );
    } else {
      setProducts([
        ...products,
        {
          ...productData,
          id: Date.now(),
        },
      ]);
    }

    setFormData(emptyForm);
    setEditId(null);
    setShowModal(false);
  };

  const deleteProduct = (id) => {
    const confirmDelete = window.confirm("Delete this product?");

    if (confirmDelete) {
      setProducts(products.filter((product) => product.id !== id));
    }
  };

  return (
    <div className="products-page">
      <div className="page-header">
        <h1>Products</h1>
        <p>Manage your product inventory</p>
      </div>

      <div className="search-section">
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search product by name or SKU"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button className="add-btn" onClick={openAddModal}>
          <FaPlus />
          Add Product
        </button>
      </div>

      <div className="table-wrapper">
        <table className="product-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>SKU</th>
              <th>Price</th>
              <th>Stock</th>
              <th>GST %</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>{product.sku}</td>
                <td>₹{product.price}</td>
                <td>{product.stock}</td>
                <td>{product.gst}%</td>

                <td className="action-buttons">
                  <button className="edit-btn" onClick={() => openEditModal(product)}>
                    <FaEdit />
                  </button>

                  <button className="delete-btn" onClick={() => deleteProduct(product.id)}>
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}

            {filteredProducts.length === 0 && (
              <tr>
                <td colSpan="6" className="empty-table">
                  No products found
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

            <h2>{editId ? "Edit Product" : "Add Product"}</h2>

            <form onSubmit={handleSubmit} className="modal-form">
              <input
                type="text"
                name="name"
                placeholder="Product Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="sku"
                placeholder="SKU"
                value={formData.sku}
                onChange={handleChange}
                required
              />

              <input
                type="number"
                name="price"
                placeholder="Price"
                value={formData.price}
                onChange={handleChange}
                required
              />

              <input
                type="number"
                name="stock"
                placeholder="Stock"
                value={formData.stock}
                onChange={handleChange}
                required
              />

              <input
                type="number"
                name="gst"
                placeholder="GST %"
                value={formData.gst}
                onChange={handleChange}
                required
              />

              <button type="submit">
                {editId ? "Update Product" : "Save Product"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;