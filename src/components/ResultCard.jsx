import React from "react";
import CopyButton from "./CopyButton";
import { PLATFORMS } from "../constants/platforms";

export default function ResultCard({ platformId, text }) {
  const platform = PLATFORMS.find((p) => p.id === platformId);
  if (!platform || !text) return null;

  return (
    <div className="fade-in" style={{
      background: "var(--bg)",
      border: "0.5px solid var(--border)",
      borderRadius: "var(--radius-lg)",
      padding: "1.25rem",
    }}>
      {/* Card header */}
      <div style={{
        display: "flex", justifyContent: "space-between",
        alignItems: "center", marginBottom: 12,
      }}>
        <div>
          <span style={{ fontSize: 14, fontWeight: 500, color: "var(--text)" }}>
            {platform.icon} {platform.label}
          </span>
          <span style={{ fontSize: 12, color: "var(--text-tertiary)", marginLeft: 8 }}>
            {platform.desc}
          </span>
        </div>
        <CopyButton text={text} />
      </div>

      {/* Divider */}
      <div style={{ borderTop: "0.5px solid var(--border)", paddingTop: 12 }}>
        <p style={{
          fontSize: 14, lineHeight: 1.75,
          color: "var(--text)", whiteSpace: "pre-wrap",
          margin: 0,
        }}>
          {text}
        </p>
      </div>
    </div>
  );
}