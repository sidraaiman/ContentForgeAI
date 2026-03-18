import { useState } from "react";
import { repurposeContent } from "../api/claude";
import { PLATFORMS } from "../constants/platforms";
import { TONES } from "../constants/tones";

export function useContentForge() {
  const [input,        setInput]        = useState("");
  const [selectedTone, setSelectedTone] = useState(TONES[0].id);
  const [selected,     setSelected]     = useState(["twitter", "linkedin"]);
  const [results,      setResults]      = useState({});
  const [activeTab,    setActiveTab]    = useState(null);
  const [loading,      setLoading]      = useState(false);
  const [error,        setError]        = useState("");

  const togglePlatform = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const generate = async () => {
    if (!input.trim())       { setError("Please paste your content first.");       return; }
    if (selected.length === 0) { setError("Select at least one platform.");         return; }

    setError("");
    setLoading(true);
    setResults({});
    setActiveTab(null);

    const tone = TONES.find((t) => t.id === selectedTone);

    try {
      const data = await repurposeContent(input, selected, PLATFORMS, tone.hint);
      setResults(data);
      setActiveTab(selected[0]);
    } catch (e) {
      setError(e.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return {
    input, setInput,
    selectedTone, setSelectedTone,
    selected, togglePlatform,
    results,
    activeTab, setActiveTab,
    loading,
    error,
    generate,
  };
}