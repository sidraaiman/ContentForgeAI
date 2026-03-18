import React from "react";

export default function Header() {
  return (
    <header style={{
      background: "var(--bg)",
      borderBottom: "0.5px solid var(--border)",
      padding: "0 1.5rem",
      height: 56,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      position: "sticky",
      top: 0,
      zIndex: 10,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 28, height: 28,
          background: "var(--text)",
          borderRadius: 6,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 14, color: "var(--bg)", fontWeight: 500,
        }}>CF</div>
        <span style={{ fontWeight: 500, fontSize: 16, color: "var(--text)" }}>ContentForge AI</span>
      </div>
      <span style={{ fontSize: 12, color: "var(--text-tertiary)" }}>
        One input → Every platform
      </span>
    </header>
  );
}