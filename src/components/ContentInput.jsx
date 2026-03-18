import React from "react";
import { SAMPLE_CONTENT } from "../constants/tones";

export default function ContentInput({ value, onChange }) {
  const wordCount = value.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div style={{
      background: "var(--bg)",
      border: "0.5px solid var(--border)",
      borderRadius: "var(--radius-lg)",
      padding: "1rem 1.25rem",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span style={{ fontSize: 13, fontWeight: 500, color: "var(--text-secondary)" }}>
          Master content
        </span>
        <button
          onClick={() => onChange(SAMPLE_CONTENT)}
          style={{
            fontSize: 12, color: "var(--text-info)",
            background: "none", border: "none", cursor: "pointer", padding: 0,
          }}
        >
          Load sample ↗
        </button>
      </div>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={8}
        placeholder="Paste your blog post, podcast transcript, article, or any long-form content here..."
        style={{ minHeight: 160 }}
      />

      <div style={{
        display: "flex", justifyContent: "space-between",
        marginTop: 6, fontSize: 12, color: "var(--text-tertiary)",
      }}>
        <span>{wordCount} {wordCount === 1 ? "word" : "words"}</span>
        {value.length > 0 && (
          <button
            onClick={() => onChange("")}
            style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-tertiary)", fontSize: 12 }}
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}