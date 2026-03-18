import React from "react";
import Header from "../components/Header";
import ContentInput from "../components/ContentInput";
import ToneSelector from "../components/ToneSelector";
import PlatformSelector from "../components/PlatformSelector";
import GenerateButton from "../components/GenerateButton";
import ResultsTabs from "../components/ResultsTabs";
import ResultCard from "../components/ResultCard";
import CopyButton from "../components/CopyButton";
import { useContentForge } from "../hooks/useContentForge";
import { PLATFORMS } from "../constants/platforms";

export default function Home() {
  const {
    input, setInput,
    selectedTone, setSelectedTone,
    selected, togglePlatform,
    results, activeTab, setActiveTab,
    loading, error, generate,
  } = useContentForge();

  const hasResults = Object.keys(results).length > 0;
  const allText = selected
    .map((id) => { const p = PLATFORMS.find(pl => pl.id === id); return `=== ${p.label} ===\n${results[id] || ""}`; })
    .join("\n\n");

  return (
    <div>
      <Header />
      <main style={{ maxWidth: 760, margin: "0 auto", padding: "2rem 1rem 4rem" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <ContentInput value={input} onChange={setInput} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <ToneSelector selected={selectedTone} onChange={setSelectedTone} />
            <PlatformSelector selected={selected} onToggle={togglePlatform} />
          </div>
          {error && <p style={{ fontSize: 13, color: "var(--text-danger)" }}>{error}</p>}
          <GenerateButton loading={loading} count={selected.length} onClick={generate} />
          {hasResults && (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <ResultsTabs selected={selected} activeTab={activeTab} onSelect={setActiveTab} />
                <CopyButton text={allText} label="Copy all" />
              </div>
              {activeTab && results[activeTab] && (
                <ResultCard platformId={activeTab} text={results[activeTab]} />
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}