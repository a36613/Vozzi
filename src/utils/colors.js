// Cores dos botões de comunicação.

// Cores pastel do design. A primeira é a cor por omissão de um botão novo.
export const BUTTON_COLORS = [
  "#CCE1FF", "#FFF0BC", "#FFD3E1", "#CBF0E3", "#E1D8FF", "#FFE4C9",
  "#D0F1F8", "#E1E7F2", "#F7DDED", "#D7F0F1", "#EDF0FF",
];
export const DEFAULT_COLOR = BUTTON_COLORS[0];

export const isHexColor = (value) => /^#[0-9A-Fa-f]{6}$/.test(value || "");

// Cores fortes (ex.: "#4F46E5") são clareadas para o fundo do cartão ficar
// pastel como no design; cores já claras são usadas tal como estão.
export function cardBackground(color) {
  if (!isHexColor(color)) return "#EDF0FF";
  const rgb = [1, 3, 5].map((i) => Number.parseInt(color.slice(i, i + 2), 16));
  const luminance = (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255;
  if (luminance > 0.78) return color;
  const mixed = rgb.map((c) => Math.round(c * 0.28 + 255 * 0.72));
  return `#${mixed.map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}
