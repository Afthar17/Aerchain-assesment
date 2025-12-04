import * as chrono from "chrono-node";

export function normalizeText(text) {
  return text.trim().replace(/\s+/g, " ");
}

export function extractPriority(text) {
  const lower = text.toLowerCase();

  if (/\b(urgent|critical|asap|very important|high priority)\b/.test(lower)) {
    return "HIGH";
  }

  if (/\b(low priority|not urgent|whenever|later)\b/.test(lower)) {
    return "LOW";
  }

  if (lower.includes("high")) return "HIGH";
  if (lower.includes("low")) return "LOW";

  return "MEDIUM";
}

export function extractStatus(text) {
  const lower = text.toLowerCase();

  if (/\b(in progress|ongoing|working on)\b/.test(lower)) return "IN_PROGRESS";
  if (/\b(done|completed|finished|already did)\b/.test(lower)) return "DONE";

  return "TODO";
}

export function extractDueDate(text) {
  const normalized = text.toLowerCase().trim();

  // 1) Try chrono first (handles "tomorrow", "next monday", etc.)
  const chronoDate = chrono.parseDate(normalized, new Date());
  if (chronoDate) {
    return chronoDate.toISOString();
  }

  // 2) Fallback: look for patterns like "in 2 days", "after 3 days", "2 days"
  const daysMatch =
    normalized.match(/in\s+(\d+)\s+days?/) ||
    normalized.match(/after\s+(\d+)\s+days?/) ||
    normalized.match(/(\d+)\s+days?/);

  if (daysMatch && daysMatch[1]) {
    const days = parseInt(daysMatch[1], 10);
    if (!Number.isNaN(days)) {
      const d = new Date();
      d.setDate(d.getDate() + days);
      return d.toISOString();
    }
  }

  return null;
}

export function extractTitleAndDescription(text) {
  let cleaned = normalizeText(text);
  const lower = cleaned.toLowerCase();

  cleaned = cleaned.replace(
    /^(create|add|make|set|please|i need to|i want to|can you|could you)\b/i,
    ""
  );

  cleaned = cleaned.replace(/\b(a|the)\s+(task|reminder|note)\b/i, "");
  cleaned = cleaned.replace(/\bby\s+.+$/i, "");
  cleaned = cleaned.replace(/\bbefore\s+.+$/i, "");
  cleaned = cleaned.replace(
    /\bnext\s+(week|month|monday|tuesday|wednesday|thursday|friday|saturday|sunday).*/i,
    ""
  );

  cleaned = normalizeText(cleaned);

  let titleCandidate = cleaned;

  const toMatch = lower.match(/\bto\b(.+)/i);
  if (toMatch?.[1]) titleCandidate = toMatch[1].trim();

  const forMatch = lower.match(/\bfor\b(.+)/i);
  if (!toMatch && forMatch?.[1]) titleCandidate = forMatch[1].trim();

  if (titleCandidate.split(/\s+/).length < 2) {
    const words = normalizeText(text).split(" ");
    titleCandidate = words.slice(0, 8).join(" ");
  }

  const title =
    titleCandidate.charAt(0).toUpperCase() + titleCandidate.slice(1);

  return {
    title,
    description: text.trim(),
  };
}

export function parseVoiceTranscript(transcript) {
  const normalized = normalizeText(transcript);

  const { title, description } = extractTitleAndDescription(normalized);

  return {
    title,
    description,
    priority: extractPriority(normalized),
    status: extractStatus(normalized),
    dueDate: extractDueDate(normalized),
  };
}
