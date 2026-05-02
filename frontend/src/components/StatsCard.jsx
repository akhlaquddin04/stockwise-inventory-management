import React from "react";
import "./StatsCard.css";

const StatsCard = ({ title, value, subtitle, icon, color = "blue", trend }) => {
  const colorMap = {
    blue: { bg: "rgba(59,130,246,0.1)", border: "rgba(59,130,246,0.25)", color: "#3b82f6" },
    green: { bg: "rgba(16,185,129,0.1)", border: "rgba(16,185,129,0.25)", color: "#10b981" },
    yellow: { bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.25)", color: "#f59e0b" },
    red: { bg: "rgba(239,68,68,0.1)", border: "rgba(239,68,68,0.25)", color: "#ef4444" },
  };
  const c = colorMap[color];

  return (
    <div className="stats-card">
      <div className="stats-icon" style={{ background: c.bg, border: `1px solid ${c.border}` }}>
        <span style={{ color: c.color }}>{icon}</span>
      </div>
      <div className="stats-body">
        <div className="stats-title">{title}</div>
        <div className="stats-value">{value}</div>
        {subtitle && <div className="stats-subtitle">{subtitle}</div>}
      </div>
    </div>
  );
};

export default StatsCard;
