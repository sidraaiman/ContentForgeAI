import React from "react";

export default function GenerateButton({ loading, count, onClick }) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      style={{
        width: "100%",
        padding: "13px",
        fontSize: 15,
        fontWeight: 500,
        background: loading ? "var(--bg-secondary)" : "var(--text)",
        color: loading ? "var(--text-secondary)" : "var(--bg)",
        border: "none",
        borderRadius: "var(--radius-md)",
        cursor: loading ? "default" : "pointer",
        fontFamily: "inherit",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        transition: "background 0.2s, color 0.2s",
      }}
    >
      {loading ? (
        <>
          <span className="spinner" />
          Repurposing your content...
        </>
      ) : (
        `Repurpose for ${count} platform${count !== 1 ? "s" : ""} ↗`
      )}
    </button>
  );
}