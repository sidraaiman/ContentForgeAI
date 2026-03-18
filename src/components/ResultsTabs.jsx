import React from "react";
import { PLATFORMS } from "../constants/platforms";

export default function ResultsTabs({ selected, activeTab, onSelect }) {
  return (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
      {selected.map((id) => {
        const p = PLATFORMS.find((pl) => pl.id === id);
        const active = activeTab === id;
        return (
          <button key={id} onClick={() => onSelect(id)} style={{
            fontSize: 13, padding: "6px 14px", borderRadius: 20,
            border: active ? "1.5px solid var(--border-md)" : "0.5px solid var(--border)",
            background: active ? "var(--bg-secondary)" : "transparent",
            color: active ? "var(--text)" : "var(--text-secondary)",
            cursor: "pointer", fontFamily: "inherit", fontWeight: active ? 500 : 400,
          }}>{p.icon} {p.label}</button>
        );
      })}
    </div>
  );
}