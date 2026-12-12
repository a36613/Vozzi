// Funções pequenas para trabalhar com texto. Não dependem de React nem do Firebase,
// por isso podem ser usadas (e testadas) em qualquer sítio.

const segmenter = typeof Intl !== "undefined" && Intl.Segmenter
  ? new Intl.Segmenter("pt", { granularity: "grapheme" })
  : null;

// Reconhece um emoji (ou parte de um, como as bandeiras).
export const EMOJI_PART = /\p{Extended_Pictographic}|\p{Regional_Indicator}/u;

// Divide em "carateres visíveis": 👨‍👩‍👧 conta como um só.
export function graphemes(value) {
  if (segmenter) return [...segmenter.segment(value)].map((part) => part.segment);
  return Array.from(value);
}

// true se o valor for exatamente um emoji.
export const isEmoji = (value) => {
  const parts = graphemes((value || "").trim());
  return parts.length === 1 && EMOJI_PART.test(parts[0]);
};

// "  olá   mundo " -> ["olá", "mundo"]
export const words = (value) => (value || "").trim().split(/\s+/).filter(Boolean);

// "  olá   mundo " -> "olá mundo"
export const cleanSpaces = (value) => (value || "").trim().replace(/\s+/g, " ");
