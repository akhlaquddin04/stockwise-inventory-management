import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { productService } from "../services/api";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stockInput, setStockInput] = useState("");
  const [stockOp, setStockOp] = useState("add");
  const [stockLoading, setStockLoading] = useState(false);

  const fetchProduct = async () => {
    try {
      const res = await productService.getById(id);
      setProduct(res.data.data);
    } catch (e) {
      toast.error("Product not found");
      navigate("/products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProduct(); }, [id]);

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${product.name}"?`)) return;
    try {
      await productService.delete(id);
      toast.success("Product deleted");
      navigate("/products");
    } catch (e) {
      toast.error(e.message);
    }
  };

  const handleStockUpdate = async (e) => {
    e.preventDefault();
    if (!stockInput) return;
    setStockLoading(true);
    try {
      const res = await productService.updateStock(id, {
        quantity: parseInt(stockInput),
        operation: stockOp,
      });
      setProduct(res.data.data);
      setStockInput("");
      toast.success("Stock updated!");
    } catch (e) {
      toast.error(e.message);
    } finally {
      setStockLoading(false);
    }
  };

  if (loading) return <div className="spinner-wrapper"><div className="spinner" /></div>;
  if (!product) return null;

  const stockStatusMap = {
    "In Stock": "badge-green",
    "Low Stock": "badge-yellow",
    "Out of Stock": "badge-red",
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">{product.name}</h1>
          <p className="page-subtitle">
            <code style={{ color: "var(--accent)", fontSize: 13 }}>{product.sku}</code> · {product.category}
          </p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Link to="/products" className="btn btn-ghost">← Back</Link>
          <Link to={`/products/${id}/edit`} className="btn btn-primary">
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
            Edit
          </Link>
          <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
        {/* Details card */}
        <div className="card fade-in-delay">
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 16, marginBottom: 20, color: "var(--text-primary)" }}>
            Product Details
          </h3>

          <div className="detail-grid">
            {[
              { label: "Price", value: `₹${Number(product.price).toLocaleString("en-IN")}`, highlight: true },
              { label: "Quantity", value: product.quantity },
              { label: "Total Value", value: `₹${Number(product.totalValue).toLocaleString("en-IN")}` },
              { label: "Threshold", value: product.threshold },
              { label: "Supplier", value: product.supplier || "—" },
              { label: "Status", value: <span className={`badge ${product.status === "Active" ? "badge-green" : "badge-gray"}`}>{product.status}</span> },
              { label: "Stock Status", value: <span className={`badge ${stockStatusMap[product.stockStatus]}`}>{product.stockStatus}</span> },
              { label: "Created", value: new Date(product.createdAt).toLocaleDateString("en-IN") },
              { label: "Updated", value: new Date(product.updatedAt).toLocaleDateString("en-IN") },
            ].map(({ label, value, highlight }) => (
              <div key={label} className="detail-item">
                <div className="detail-label">{label}</div>
                <div className="detail-value" style={highlight ? { color: "var(--green)", fontWeight: 700, fontSize: 18 } : {}}>
                  {value}
                </div>
              </div>
            ))}
          </div>

          {product.description && (
            <div style={{ marginTop: 20, paddingTop: 20, borderTop: "1px solid var(--border)" }}>
              <div className="detail-label">Description</div>
              <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.7, marginTop: 8 }}>{product.description}</p>
            </div>
          )}
        </div>

        {/* Stock management */}
        <div className="card fade-in-delay">
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 16, marginBottom: 8, color: "var(--text-primary)" }}>
            Stock Management
          </h3>

          <div style={{ textAlign: "center", padding: "24px 0" }}>
            <div style={{ fontSize: 48, fontFamily: "var(--font-display)", fontWeight: 800, color: product.quantity === 0 ? "var(--red)" : product.quantity <= product.threshold ? "var(--yellow)" : "var(--green)" }}>
              {product.quantity}
            </div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>Current Quantity</div>
          </div>

          <form onSubmit={handleStockUpdate}>
            <div className="form-group">
              <label className="form-label">Operation</label>
              <select className="form-control" value={stockOp} onChange={(e) => setStockOp(e.target.value)}>
                <option value="add">➕ Add Stock</option>
                <option value="subtract">➖ Remove Stock</option>
                <option value="set">🔄 Set Quantity</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Amount</label>
              <input
                className="form-control"
                type="number"
                min="0"
                value={stockInput}
                onChange={(e) => setStockInput(e.target.value)}
                placeholder="Enter quantity"
              />
            </div>
            <button className="btn btn-primary" type="submit" disabled={stockLoading} style={{ width: "100%" }}>
              {stockLoading ? "Updating..." : "Update Stock"}
            </button>
          </form>
        </div>
      </div>

      <style>{`
        .detail-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
        .detail-item {}
        .detail-label {
          font-size: 11px;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.8px;
          margin-bottom: 4px;
        }
        .detail-value {
          font-size: 15px;
          color: var(--text-primary);
          font-weight: 500;
        }
      `}</style>
    </div>
  );
};

export default ProductDetail;
