import { Check } from "lucide-react";
import { BUTTON_COLORS } from "../../utils/colors.js";

// Quadradinhos de cor + botão "+" para escolher qualquer outra cor.
export default function ColorPicker({ value, onChange }) {
  // Se o botão já tinha uma cor fora da lista, ela aparece no fim.
  const colors = BUTTON_COLORS.includes(value) ? BUTTON_COLORS : [...BUTTON_COLORS, value];
  return (
    <fieldset className="field">
      <legend className="field-label">Cor</legend>
      <div className="swatches">
        {colors.map((color) => (
          <button type="button" key={color} className="swatch" style={{ background: color }}
            aria-label={`Cor ${color}`} aria-pressed={value === color}
            onClick={() => onChange(color)}>
            {value === color && <Check size={16} strokeWidth={3} />}
          </button>
        ))}
        <label className="swatch swatch-custom" title="Outra cor">
          <input type="color" value={value} aria-label="Escolher outra cor"
            onChange={(event) => onChange(event.target.value.toUpperCase())} />
          +
        </label>
      </div>
    </fieldset>
  );
}
