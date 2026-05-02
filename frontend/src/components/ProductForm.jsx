import React, { useState } from "react";

const CATEGORIES = [
  "Electronics", "Clothing", "Food & Beverages", "Furniture",
  "Stationery", "Sports", "Health & Beauty", "Toys", "Automotive", "Other",
];

const ProductForm = ({ initialData = {}, onSubmit, loading }) => {
  const [form, setForm] = useState({
    name: initialData.name || "",
    sku: initialData.sku || "",
    category: initialData.category || "",
    description: initialData.description || "",
    price: initialData.price || "",
    quantity: initialData.quantity || "",
    threshold: initialData.threshold || 10,
    supplier: initialData.supplier || "",
    status: initialData.status || "Active",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Product Name *</label>
          <input
            className="form-control"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Wireless Headphones"
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label">SKU *</label>
          <input
            className="form-control"
            name="sku"
            value={form.sku}
            onChange={handleChange}
            placeholder="e.g. WH-001"
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Category *</label>
          <select
            className="form-control"
            name="category"
            value={form.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Status</label>
          <select
            className="form-control"
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Discontinued">Discontinued</option>
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Price (₹) *</label>
          <input
            className="form-control"
            name="price"
            type="number"
            min="0"
            step="0.01"
            value={form.price}
            onChange={handleChange}
            placeholder="0.00"
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label">Quantity *</label>
          <input
            className="form-control"
            name="quantity"
            type="number"
            min="0"
            value={form.quantity}
            onChange={handleChange}
            placeholder="0"
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Low Stock Threshold</label>
          <input
            className="form-control"
            name="threshold"
            type="number"
            min="0"
            value={form.threshold}
            onChange={handleChange}
            placeholder="10"
          />
        </div>
        <div className="form-group">
          <label className="form-label">Supplier</label>
          <input
            className="form-control"
            name="supplier"
            value={form.supplier}
            onChange={handleChange}
            placeholder="e.g. TechCorp India"
          />
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea
          className="form-control"
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Product description..."
          rows={3}
          style={{ resize: "vertical" }}
        />
      </div>

      <button className="btn btn-primary" type="submit" disabled={loading}>
        {loading ? (
          <>
            <span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} />
            Saving...
          </>
        ) : (
          <>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
              <polyline points="17,21 17,13 7,13 7,21" />
              <polyline points="7,3 7,8 15,8" />
            </svg>
            Save Product
          </>
        )}
      </button>
    </form>
  );
};

export default ProductForm;
