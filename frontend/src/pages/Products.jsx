import React, { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { productService } from "../services/api";

const CATEGORIES = [
  "", "Electronics", "Clothing", "Food & Beverages", "Furniture",
  "Stationery", "Sports", "Health & Beauty", "Toys", "Automotive", "Other",
];

const stockBadge = (status) => {
  if (status === "In Stock") return <span className="badge badge-green"><span className="dot dot-green" />{status}</span>;
  if (status === "Low Stock") return <span className="badge badge-yellow"><span className="dot dot-yellow" />{status}</span>;
  return <span className="badge badge-red"><span className="dot dot-red" />{status}</span>;
};

const statusBadge = (status) => {
  const map = { Active: "badge-green", Inactive: "badge-gray", Discontinued: "badge-red" };
  return <span className={`badge ${map[status] || "badge-gray"}`}>{status}</span>;
};

const Products = () => {
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [deleting, setDeleting] = useState(null);
  const [searchInput, setSearchInput] = useState("");

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await productService.getAll({ search, category, page, limit: 10 });
      setProducts(res.data.data);
      setTotalPages(res.data.pages);
      setStats(res.data.stats || {});
    } catch (e) {
      toast.error(e.message);
    } finally {
      setLoading(false);
    }
  }, [search, category, page]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(searchInput);
    setPage(1);
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    setDeleting(id);
    try {
      await productService.delete(id);
      toast.success(`"${name}" deleted`);
      fetchProducts();
    } catch (e) {
      toast.error(e.message);
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Products</h1>
          <p className="page-subtitle">{stats.totalProducts || 0} total products · ₹{Number(stats.totalValue || 0).toLocaleString("en-IN")} value</p>
        </div>
        <Link to="/products/add" className="btn btn-primary">
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg>
          Add Product
        </Link>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
        <form onSubmit={handleSearch} style={{ display: "flex", gap: 8, flex: 1, minWidth: 240 }}>
          <div className="search-bar" style={{ flex: 1 }}>
            <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
            <input
              className="form-control"
              placeholder="Search by name, SKU, supplier..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </div>
          <button className="btn btn-ghost" type="submit">Search</button>
        </form>
        <select
          className="form-control"
          style={{ width: 180 }}
          value={category}
          onChange={(e) => { setCategory(e.target.value); setPage(1); }}
        >
          <option value="">All Categories</option>
          {CATEGORIES.filter(Boolean).map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {/* Table */}
      {loading ? (
        <div className="spinner-wrapper"><div className="spinner" /></div>
      ) : products.length === 0 ? (
        <div className="empty-state">
          <svg width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path d="M20 7H4a2 2 0 00-2 2v6a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z" />
            <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
          </svg>
          <p>No products found</p>
          <Link to="/products/add" className="btn btn-primary btn-sm">Add your first product</Link>
        </div>
      ) : (
        <>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Product</th><th>SKU</th><th>Category</th>
                  <th>Price</th><th>Quantity</th><th>Stock</th>
                  <th>Status</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p._id}>
                    <td>
                      <Link to={`/products/${p._id}`} style={{ color: "var(--text-primary)", fontWeight: 500 }}>
                        {p.name}
                      </Link>
                      {p.supplier && <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{p.supplier}</div>}
                    </td>
                    <td><code style={{ color: "var(--accent)", fontSize: 12, background: "var(--accent-glow)", padding: "2px 6px", borderRadius: 4 }}>{p.sku}</code></td>
                    <td>{p.category}</td>
                    <td style={{ fontWeight: 600, color: "var(--text-primary)" }}>₹{Number(p.price).toLocaleString("en-IN")}</td>
                    <td style={{ fontWeight: 600 }}>{p.quantity}</td>
                    <td>{stockBadge(p.stockStatus)}</td>
                    <td>{statusBadge(p.status)}</td>
                    <td>
                      <div style={{ display: "flex", gap: 8 }}>
                        <Link to={`/products/${p._id}/edit`} className="btn btn-ghost btn-sm">Edit</Link>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(p._id, p.name)}
                          disabled={deleting === p._id}
                        >
                          {deleting === p._id ? "..." : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 24 }}>
              <button className="btn btn-ghost btn-sm" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>← Prev</button>
              <span style={{ display: "flex", alignItems: "center", color: "var(--text-muted)", fontSize: 13 }}>
                Page {page} of {totalPages}
              </span>
              <button className="btn btn-ghost btn-sm" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}>Next →</button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Products;
