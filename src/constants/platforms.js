export const PLATFORMS = [
  {
    id: "twitter",
    label: "Twitter / X",
    icon: "𝕏",
    desc: "3-tweet thread with a strong opening hook",
    promptHint:
      "Write a 3-tweet thread. Start with a punchy hook (no 'Thread:' label). Each tweet ≤280 chars. Separate with '---'.",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    icon: "in",
    desc: "Professional insight post",
    promptHint:
      "Write a LinkedIn post. Start with a bold first line (no greeting). Use short paragraphs. End with a call-to-action or question.",
  },
  {
    id: "instagram",
    label: "Instagram",
    icon: "IG",
    desc: "Caption + 10 relevant hashtags",
    promptHint:
      "Write an Instagram caption (2–4 short paragraphs, conversational). Then on a new line add exactly 10 hashtags separated by spaces.",
  },
  {
    id: "newsletter",
    label: "Newsletter",
    icon: "✉",
    desc: "Email-ready intro snippet",
    promptHint:
      "Write a newsletter intro (150–200 words). Include a subject line on the first line prefixed with 'Subject: '. Then the body copy.",
  },
  {
    id: "youtube",
    label: "YouTube",
    icon: "▶",
    desc: "Video description + tags",
    promptHint:
      "Write a YouTube video description (2–3 paragraphs). Then on a new line add 'Tags: ' followed by 8–10 comma-separated tags.",
  },
];

export const PLATFORM_IDS = PLATFORMS.map((p) => p.id);