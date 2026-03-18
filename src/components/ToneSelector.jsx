import React from "react";
import { TONES } from "../constants/tones";

export default function ToneSelector({ selected, onChange }) {
  return (
    <div style={{
      background: "var(--bg)",
      border: "0.5px solid var(--border)",
      borderRadius: "var(--radius-lg)",
      padding: "1rem 1.25rem",
    }}>
      <p style={{ fontSize: 13, fontWeight: 500, color: "var(--text-secondary)", marginBottom: 10 }}>Tone</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {TONES.map((t) => {
          const active = selected === t.id;
          return (
            <button
              key={t.id}
              title={t.hint}
              onClick={() => onChange(t.id)}
              style={{
                fontSize: 12, padding: "5px 12px", borderRadius: 20,
                border: active ? "1.5px solid var(--border-info)" : "0.5px solid var(--border-md)",
                background: active ? "var(--bg-info)" : "transparent",
                color: active ? "var(--text-info)" : "var(--text-secondary)",
                cursor: "pointer", fontFamily: "inherit", transition: "all 0.15s",
              }}
            >
              {t.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}