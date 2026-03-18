import React, { useState } from "react";

export default function CopyButton({ text, label = "Copy" }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <button
      onClick={handleCopy}
      style={{
        fontSize: 12,
        padding: "5px 12px",
        background: copied ? "var(--bg-success)" : "transparent",
        color: copied ? "var(--text-success)" : "var(--text-secondary)",
        border: "0.5px solid var(--border-md)",
        borderRadius: "var(--radius-md)",
        cursor: "pointer",
        fontFamily: "inherit",
        transition: "all 0.15s",
      }}
    >
      {copied ? "Copied!" : label}
    </button>
  );
}