import { MOCK_RESULTS } from "./mockData.js";

const API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

// ── Mock mode ──────────────────────────────────────────────
// Set to true when you have no API credits.
// Set to false once your credits are topped up.
export const MOCK_MODE = false; // using real xAI key
// ──────────────────────────────────────────────────────────

/** Simulates a ~1.2 s API delay so the loading state is visible */
function mockDelay() {
  return new Promise((res) => setTimeout(res, 1200));
}

/**
 * Repurpose master content for multiple platforms.
 *
 * @param {string}   content      - The raw master content
 * @param {string[]} platformIds  - e.g. ["twitter", "linkedin"]
 * @param {object[]} platforms    - full platform objects (for promptHints)
 * @param {string}   toneHint     - e.g. "Clear, authoritative, polished"
 * @returns {Promise<Record<string, string>>} - { twitter: "...", linkedin: "..." }
 */
export async function repurposeContent(content, platformIds, platforms, toneHint) {
  // ── Mock mode ──
  if (MOCK_MODE) {
    await mockDelay();
    const data = {};
    platformIds.forEach((id) => {
      data[id] = MOCK_RESULTS[id] ?? `[Mock] No sample available for "${id}" yet.`;
    });
    return data;
  }

  // ── Real Gemini API ──
  const platformInstructions = platformIds
    .map((id) => {
      const p = platforms.find((pl) => pl.id === id);
      return `"${id}": ${p.promptHint}`;
    })
    .join("\n");

  const prompt = `You are an expert social media content strategist.
Repurpose the master content below into platform-optimised posts.
Tone to apply: ${toneHint}.
Respond ONLY with a valid JSON object — no markdown fences, no preamble, no explanation.
Keys must be exactly: ${platformIds.join(", ")}.
Values are strings. Use \\n for newlines inside strings.

MASTER CONTENT:
${content}

PLATFORM INSTRUCTIONS (key → how to write it):
${platformInstructions}

Return only the JSON object.`;

  const res = await fetch(`${API_URL}?key=${API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 1500,
      },
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || `API error ${res.status}`);
  }

  const data = await res.json();
  const raw  = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
  const clean = raw.replace(/```json|```/g, "").trim();

  try {
    return JSON.parse(clean);
  } catch {
    throw new Error("Could not parse AI response. Please try again.");
  }
}