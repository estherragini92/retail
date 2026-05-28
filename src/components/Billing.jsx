import React, { useState } from "react";
import {
  FaSearch,
  FaMicrophone,
  FaPlus,
  FaMinus,
  FaTrash,
  FaSave,
  FaPrint,
  FaFileInvoice,
  FaDownload,
  FaTimes,
} from "react-icons/fa";

const Billing = ({
  products,
  setProducts,
  customers,
  setCustomers,
  invoices,
  setInvoices,
  settings,
}) => {
  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [search, setSearch] = useState("");
  const [showInvoice, setShowInvoice] = useState(false);
  const [currentInvoice, setCurrentInvoice] = useState(null);
const [isListening, setIsListening] = useState(false);
  const addToCart = (product) => {
    if (Number(product.stock) <= 0) {
      alert("This product is out of stock");
      return;
    }

    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      if (existing.qty >= Number(product.stock)) {
        alert("No more stock available");
        return;
      }

      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const increaseQty = (id) => {
    const product = products.find((p) => p.id === id);
    const cartItem = cart.find((item) => item.id === id);

    if (cartItem.qty >= Number(product.stock)) {
      alert("No more stock available");
      return;
    }

    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, qty: item.qty + 1 }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, qty: item.qty - 1 }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const subtotal = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.qty,
    0
  );

  const gstAmount = cart.reduce(
    (sum, item) =>
      sum + (Number(item.price) * item.qty * Number(item.gst)) / 100,
    0
  );

  const discount = 0;
  const grandTotal = subtotal + gstAmount - discount;

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.sku.toLowerCase().includes(search.toLowerCase())
  );
const startVoiceBilling = () => {
  if (!settings.voiceBilling) {
    alert("Voice billing is disabled in settings");
    return;
  }

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Speech Recognition not supported in this browser");
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = "en-IN";
  recognition.continuous = false;
  recognition.interimResults = false;

  setIsListening(true);

  recognition.start();

  recognition.onresult = (event) => {
    const voiceText =
      event.results[0][0].transcript.toLowerCase();

    const matchedProduct = products.find((product) =>
      voiceText.includes(product.name.toLowerCase())
    );

    if (matchedProduct) {
      addToCart(matchedProduct);
      alert(`${matchedProduct.name} added to cart`);
    } else {
      alert("No matching product found");
    }
  };

  recognition.onerror = () => {
    alert("Voice recognition failed");
  };

  recognition.onend = () => {
    setIsListening(false);
  };
};
  const generateInvoice = () => {
    if (cart.length === 0) {
      alert("Please add products before generating invoice");
      return;
    }

    const invoice = {
      id: `${settings.invoicePrefix || "INV"}-${Date.now()}`,
      customer: customerName || "Walk-in Customer",
      amount: `₹${grandTotal.toFixed(2)}`,
      date: new Date().toLocaleDateString("en-IN"),
      status: "Paid",
      items: cart,
      subtotal,
      discount,
      gstAmount,
      grandTotal,
    };

    setInvoices([...invoices, invoice]);

    const updatedProducts = products.map((product) => {
      const soldItem = cart.find((item) => item.id === product.id);

      if (soldItem) {
        return {
          ...product,
          stock: Math.max(Number(product.stock) - soldItem.qty, 0),
        };
      }

      return product;
    });

    setProducts(updatedProducts);

    if (customerName.trim() !== "") {
      const existingCustomer = customers.find(
        (customer) =>
          customer.name.toLowerCase() === customerName.toLowerCase()
      );

      if (existingCustomer) {
        setCustomers(
          customers.map((customer) =>
            customer.id === existingCustomer.id
              ? {
                  ...customer,
                  purchases: `₹${(
                    Number(
                      String(customer.purchases || "0").replace(/[₹,]/g, "")
                    ) + grandTotal
                  ).toFixed(2)}`,
                }
              : customer
          )
        );
      } else {
        setCustomers([
          ...customers,
          {
            id: Date.now(),
            name: customerName,
            phone: "Not Added",
            email: "Not Added",
            purchases: `₹${grandTotal.toFixed(2)}`,
          },
        ]);
      }
    }

    setCurrentInvoice(invoice);
    setShowInvoice(true);
    setCart([]);
    setCustomerName("");
  };

  const printInvoice = () => {
    window.print();
  };

  return (
    <div className="billing-page">
      <div className="page-header">
        <h1>Billing</h1>
        <p>Create invoices and manage billing</p>
      </div>

      <div className="billing-layout">
        <div className="billing-left">
          <div className="search-box billing-search">
            <FaSearch className="search-icon" />

            <input
              type="text"
              placeholder="Search product by name or SKU"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button
              className={isListening ? "mic-btn listening" : "mic-btn"}
              onClick={startVoiceBilling}>
              <FaMicrophone />
            </button>
          </div>

          <div className="available-title">Available Products</div>

          <div className="product-list">
            {filteredProducts.map((product) => (
              <div
                className={
                  Number(product.stock) <= 0
                    ? "billing-product-card out-stock"
                    : "billing-product-card"
                }
                key={product.id}
                onClick={() => addToCart(product)}
              >
                <div>
                  <h3>{product.name}</h3>
                  <p>
                    GST {product.gst}% • Stock {product.stock}
                  </p>
                </div>

                <h4>₹{product.price}</h4>
              </div>
            ))}

            {filteredProducts.length === 0 && (
              <p className="empty-cart">No products found</p>
            )}
          </div>
        </div>

        <div className="billing-right">
          <div className="customer-box">
            <label>Customer Name (Optional)</label>

            <input
              type="text"
              placeholder="Enter customer name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />
          </div>

          <div className="invoice-box">
            <div className="invoice-head">
              <h2>Invoice Items</h2>
              <span>{cart.length} items</span>
            </div>

            <div className="cart-header">
              <span>Item</span>
              <span>Qty</span>
              <span>Price</span>
              <span>Total</span>
            </div>

            {cart.length === 0 ? (
              <p className="empty-cart">No items added</p>
            ) : (
              cart.map((item) => (
                <div className="cart-row" key={item.id}>
                  <div className="cart-item-name">{item.name}</div>

                  <div className="qty-box">
                    <button onClick={() => decreaseQty(item.id)}>
                      <FaMinus />
                    </button>

                    <span>{item.qty}</span>

                    <button onClick={() => increaseQty(item.id)}>
                      <FaPlus />
                    </button>
                  </div>

                  <div>₹{item.price}</div>

                  <div>₹{Number(item.price) * item.qty}</div>

                  <button
                    className="cart-delete"
                    onClick={() => removeItem(item.id)}
                  >
                    <FaTrash />
                  </button>
                </div>
              ))
            )}

            <div className="billing-summary">
              <div>
                <span>Subtotal:</span>
                <b>₹{subtotal}</b>
              </div>

              <div>
                <span>Discount:</span>
                <b>{discount}</b>
              </div>

              <div>
                <span>GST:</span>
                <b>₹{gstAmount.toFixed(2)}</b>
              </div>
            </div>

            <div className="grand-total">
              <span>Grand Total</span>
              <b>₹{grandTotal.toFixed(2)}</b>
            </div>

            <div className="billing-buttons">
              <button className="generate-btn" onClick={generateInvoice}>
                <FaFileInvoice />
                Generate
              </button>

              <button className="save-btn">
                <FaSave />
                Save
              </button>

              <button className="print-btn" onClick={printInvoice}>
                <FaPrint />
                Print
              </button>
            </div>
          </div>
        </div>
      </div>

      {showInvoice && currentInvoice && (
        <div className="invoice-modal">
          <div className="invoice-preview">
            <button
              className="invoice-close"
              onClick={() => setShowInvoice(false)}
            >
              <FaTimes />
            </button>

            <div className="invoice-header-preview">
              <div>
                <h2 className="invoice-logo">
                  {settings.shopName || "RetailFlow"}
                </h2>

                <p>{settings.ownerName || "Smart retail billing"}</p>

                <div className="shop-details">
                  <p>{settings.address}</p>
                  <p>Phone: {settings.phone}</p>
                  <p>Email: {settings.email}</p>
                  <p>GST: {settings.gstNumber}</p>
                </div>
              </div>

              <div className="invoice-meta">
                <h2>INVOICE</h2>

                <p>Invoice No:</p>
                <h4>{currentInvoice.id}</h4>

                <p>Date:</p>
                <h4>{currentInvoice.date}</h4>

                <p>Customer Details:</p>
                <h4>{currentInvoice.customer}</h4>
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
                {currentInvoice.items.map((item) => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.qty}</td>
                    <td>₹{item.price}</td>
                    <td>₹{Number(item.price) * item.qty}</td>
                  </tr>
                ))}

                <tr>
                  <td></td>
                  <td></td>
                  <td className="summary-label">Subtotal:</td>
                  <td>₹{currentInvoice.subtotal}</td>
                </tr>

                <tr>
                  <td></td>
                  <td></td>
                  <td className="summary-label">Discount:</td>
                  <td>{currentInvoice.discount}</td>
                </tr>

                <tr>
                  <td></td>
                  <td></td>
                  <td className="summary-label">GST:</td>
                  <td>₹{currentInvoice.gstAmount.toFixed(2)}</td>
                </tr>

                <tr className="preview-total">
                  <td></td>
                  <td></td>
                  <td>Grand Total</td>
                  <td>₹{currentInvoice.grandTotal.toFixed(2)}</td>
                </tr>
              </tbody>
            </table>

            <div className="invoice-actions">
              <button className="download-pdf" onClick={printInvoice}>
                <FaDownload />
                Download PDF
              </button>

              <button className="print-invoice" onClick={printInvoice}>
                <FaPrint />
                Print
              </button>

              <button
                className="close-invoice"
                onClick={() => setShowInvoice(false)}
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

export default Billing;