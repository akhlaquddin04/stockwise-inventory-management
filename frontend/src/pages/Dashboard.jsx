import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { productService } from "../services/api";
import StatsCard from "../components/StatsCard";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend
} from "recharts";
import "./Dashboard.css";

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"];

const stockBadge = (status) => {
  if (status === "In Stock") return <span className="badge badge-green"><span className="dot dot-green" />In Stock</span>;
  if (status === "Low Stock") return <span className="badge badge-yellow"><span className="dot dot-yellow" />Low Stock</span>;
  return <span className="badge badge-red"><span className="dot dot-red" />Out of Stock</span>;
};

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await productService.getAll({ limit: 100 });
        setData(res.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  if (loading) return (
    <div className="spinner-wrapper">
      <div className="spinner" />
      <span style={{ color: "var(--text-muted)", fontSize: 14 }}>Loading dashboard...</span>
    </div>
  );

  const { stats, data: products = [] } = data || {};

  // Category breakdown for pie chart
  const categoryMap = {};
  products.forEach((p) => {
    categoryMap[p.category] = (categoryMap[p.category] || 0) + 1;
  });
  const pieData = Object.entries(categoryMap).map(([name, value]) => ({ name, value }));

  // Top 5 by quantity for bar chart
  const topProducts = [...products]
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 6)
    .map((p) => ({ name: p.name.length > 14 ? p.name.slice(0, 14) + "…" : p.name, qty: p.quantity }));

  // Recent low stock
  const lowStockItems = products
    .filter((p) => p.stockStatus === "Low Stock" || p.stockStatus === "Out of Stock")
    .slice(0, 5);

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Overview of your inventory</p>
        </div>
        <Link to="/products/add" className="btn btn-primary">
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M12 5v14M5 12h14" />
          </svg>
          Add Product
        </Link>
      </div>

      {/* Stats */}
      <div className="stats-grid fade-in-delay">
        <StatsCard
          title="Total Products"
          value={stats?.totalProducts || 0}
          subtitle="All categories"
          color="blue"
          icon={<svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20 7H4a2 2 0 00-2 2v6a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z" /><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" /></svg>}
        />
        <StatsCard
          title="Total Value"
          value={`₹${Number(stats?.totalValue || 0).toLocaleString("en-IN")}`}
          subtitle="Inventory worth"
          color="green"
          icon={<svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" /></svg>}
        />
        <StatsCard
          title="Low Stock"
          value={stats?.lowStock || 0}
          subtitle="Need restocking"
          color="yellow"
          icon={<svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>}
        />
        <StatsCard
          title="Out of Stock"
          value={stats?.outOfStock || 0}
          subtitle="Immediate action needed"
          color="red"
          icon={<svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><line x1="4.93" y1="4.93" x2="19.07" y2="19.07" /></svg>}
        />
      </div>

      {/* Charts */}
      <div className="charts-grid fade-in-delay-2">
        <div className="card">
          <h3 className="chart-title">Top Products by Quantity</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={topProducts} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e2d4a" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: "#131d35", border: "1px solid #1e2d4a", borderRadius: 8, color: "#e2e8f0" }}
                cursor={{ fill: "rgba(59,130,246,0.05)" }}
              />
              <Bar dataKey="qty" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="chart-title">Products by Category</h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="45%" outerRadius={80} dataKey="value" labelLine={false}>
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: "#131d35", border: "1px solid #1e2d4a", borderRadius: 8, color: "#e2e8f0" }} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, color: "#94a3b8" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Low stock alert */}
      {lowStockItems.length > 0 && (
        <div className="card fade-in-delay-2" style={{ marginTop: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h3 className="chart-title" style={{ margin: 0 }}>⚠️ Stock Alerts</h3>
            <Link to="/products" className="btn btn-ghost btn-sm">View All</Link>
          </div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>Product</th><th>SKU</th><th>Category</th><th>Qty</th><th>Status</th></tr>
              </thead>
              <tbody>
                {lowStockItems.map((p) => (
                  <tr key={p._id}>
                    <td style={{ color: "var(--text-primary)", fontWeight: 500 }}>
                      <Link to={`/products/${p._id}`} style={{ color: "inherit" }}>{p.name}</Link>
                    </td>
                    <td><code style={{ color: "var(--accent)", fontSize: 12 }}>{p.sku}</code></td>
                    <td>{p.category}</td>
                    <td style={{ fontWeight: 600 }}>{p.quantity}</td>
                    <td>{stockBadge(p.stockStatus)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
