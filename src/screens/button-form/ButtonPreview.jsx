import { CirclePlus } from "lucide-react";
import { cardBackground } from "../../utils/colors.js";
import { isEmoji } from "../../utils/text.js";

// Mostra como o botão vai ficar enquanto se preenche o formulário.
export default function ButtonPreview({ form, label }) {
  return (
    <div className="field">
      <span className="field-label">{label}</span>
      <div className="preview">
        <span className={`preview-tile${form.emoji.trim() && !isEmoji(form.emoji) ? " is-word" : ""}`}
          style={{ background: cardBackground(form.color) }}>
          {form.emoji.trim() || <CirclePlus className="icon-blue" size={26} />}
        </span>
        <span>
          <strong>{form.name.trim() || "Nome do botão"}</strong>
          <span className="muted small block">Insere: {form.text.trim() || "…"}</span>
        </span>
      </div>
    </div>
  );
}
