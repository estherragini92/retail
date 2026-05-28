import React from "react";
import { FaUpload, FaSave, FaSun, FaMoon } from "react-icons/fa";

const Settings = ({ settings, setSettings }) => {
  const handleChange = (e) => {
    setSettings({
      ...settings,
      [e.target.name]: e.target.value,
    });
  };

  const handleToggle = (name) => {
    setSettings({
      ...settings,
      [name]: !settings[name],
    });
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setSettings({
        ...settings,
        logo: reader.result,
      });
    };

    reader.readAsDataURL(file);
  };

  const saveSettings = () => {
    localStorage.setItem("settings", JSON.stringify(settings));
    alert("Settings saved successfully");
  };

  return (
    <div className="settings-page">
      <div className="page-header">
        <h1>Settings</h1>
        <p>Manage your shop settings and preferences</p>
      </div>

      <div className="settings-card">
        <h2>Shop Information</h2>

        <div className="settings-grid">
          <div className="input-group">
            <label>Shop Name *</label>
            <input
              type="text"
              name="shopName"
              placeholder="Enter your Shop name"
              value={settings.shopName || ""}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Owner Name *</label>
            <input
              type="text"
              name="ownerName"
              placeholder="Enter your owner name"
              value={settings.ownerName || ""}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Phone Number *</label>
            <input
              type="text"
              name="phone"
              placeholder="+91 6756489302"
              value={settings.phone || ""}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="shop@example.com"
              value={settings.email || ""}
              onChange={handleChange}
            />
          </div>

          <div className="input-group full-width">
            <label>Shop Address</label>
            <textarea
              name="address"
              rows="4"
              placeholder="Enter your Shop address"
              value={settings.address || ""}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="input-group">
            <label>GST Number (Optional)</label>
            <input
              type="text"
              name="gstNumber"
              placeholder="22AAAAA0000A1Z5"
              value={settings.gstNumber || ""}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Upload Logo (Optional)</label>

            <label className="upload-box">
              {settings.logo ? (
                <img src={settings.logo} alt="Shop Logo" />
              ) : (
                <>
                  <FaUpload />
                  <span>Click to upload or drag and drop</span>
                  <small>PNG, JPG up to 2MB</small>
                </>
              )}

              <input
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                hidden
              />
            </label>
          </div>
        </div>
      </div>

      <div className="settings-card">
        <h2>Tax Settings</h2>

        <div className="settings-grid">
          <div className="input-group">
            <label>Default GST %</label>
            <input
              type="text"
              name="defaultGst"
              value={settings.defaultGst || ""}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Invoice Prefix</label>
            <input
              type="text"
              name="invoicePrefix"
              value={settings.invoicePrefix || ""}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>

      <div className="settings-card">
        <h2>Invoice Template</h2>

        <div className="template-list">
          <div className="template-option">
            <div>
              <h3>Classic Template</h3>
              <p>Simple and professional invoice layout</p>
            </div>

            <button
              className={
                settings.template === "classic" ? "active-template-btn" : ""
              }
              onClick={() =>
                setSettings({ ...settings, template: "classic" })
              }
            >
              {settings.template === "classic" ? "Active" : "Available"}
            </button>
          </div>

          <div className="template-option">
            <div>
              <h3>Modern Template</h3>
              <p>Contemporary design with vibrant colors</p>
            </div>

            <button
              className={
                settings.template === "modern" ? "active-template-btn" : ""
              }
              onClick={() =>
                setSettings({ ...settings, template: "modern" })
              }
            >
              {settings.template === "modern" ? "Active" : "Available"}
            </button>
          </div>
        </div>
      </div>

      <div className="settings-card">
        <h2>Voice Command Settings</h2>

        <div className="toggle-card">
          <div>
            <h3>Enable Voice Billing</h3>
            <p>Use microphone for quick product entry</p>
          </div>

          <label className="switch">
            <input
              type="checkbox"
              checked={Boolean(settings.voiceBilling)}
              onChange={() => handleToggle("voiceBilling")}
            />
            <span className="slider"></span>
          </label>
        </div>

        <div className="toggle-card">
          <div>
            <h3>Auto-save Invoices</h3>
            <p>Automatically save invoices as drafts</p>
          </div>

          <label className="switch">
            <input
              type="checkbox"
              checked={Boolean(settings.autoSave)}
              onChange={() => handleToggle("autoSave")}
            />
            <span className="slider"></span>
          </label>
        </div>
      </div>

      <div className="settings-card">
        <h2>Appearance</h2>

        <div className="appearance-grid">
          <div
            className={
              settings.appearance === "light"
                ? "appearance-card selected"
                : "appearance-card"
            }
            onClick={() =>
              setSettings({ ...settings, appearance: "light" })
            }
          >
            <FaSun />

            <div>
              <h3>Light Mode</h3>
              <p>Clean and bright interface</p>
            </div>

            <span></span>
          </div>

          <div
            className={
              settings.appearance === "dark"
                ? "appearance-card selected"
                : "appearance-card"
            }
            onClick={() =>
              setSettings({ ...settings, appearance: "dark" })
            }
          >
            <FaMoon />

            <div>
              <h3>Dark Mode</h3>
              <p>Easy on the eyes</p>
            </div>

            <span></span>
          </div>
        </div>
      </div>

      <button className="settings-save-btn" onClick={saveSettings}>
        <FaSave />
        Save Settings
      </button>
    </div>
  );
};

export default Settings;