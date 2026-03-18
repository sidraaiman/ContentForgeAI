import React from "react";
import { PLATFORMS } from "../constants/platforms";

export default function PlatformSelector({ selected, onToggle }) {
  return (
    <div style={{
      background: "var(--bg)",
      border: "0.5px solid var(--border)",
      borderRadius: "var(--radius-lg)",
      padding: "1rem 1.25rem",
    }}>
      <p style={{ fontSize: 13, fontWeight: 500, color: "var(--text-secondary)", marginBottom: 10 }}>Platforms</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {PLATFORMS.map((p) => {
          const active = selected.includes(p.id);
          return (
            <button
              key={p.id}
              title={p.desc}
              onClick={() => onToggle(p.id)}
              style={{
                fontSize: 12, padding: "5px 12px", borderRadius: 20,
                border: active ? "1.5px solid var(--border-success)" : "0.5px solid var(--border-md)",
                background: active ? "var(--bg-success)" : "transparent",
                color: active ? "var(--text-success)" : "var(--text-secondary)",
                cursor: "pointer", fontFamily: "inherit", transition: "all 0.15s",
              }}
            >
              {p.icon} {p.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}