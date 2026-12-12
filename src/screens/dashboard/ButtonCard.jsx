import { Check, Settings } from "lucide-react";
import { cardBackground } from "../../utils/colors.js";
import { isEmoji } from "../../utils/text.js";

// Um cartão de comunicação (emoji/palavra + nome).
// Os botões do utilizador têm uma roda dentada para editar; os pré-definidos não.
export default function ButtonCard({ button, selected, onToggle, onEdit }) {
  return (
    <div className="card-wrap">
      <button
        className={`aac-card${selected ? " selected" : ""}`}
        style={{ background: cardBackground(button.color) }}
        aria-pressed={selected}
        onClick={onToggle}
      >
        {button.emoji && (
          <span className={`aac-emoji${isEmoji(button.emoji) ? "" : " is-word"}`} aria-hidden="true">{button.emoji}</span>
        )}
        <span className="aac-label">{button.name}</span>
      </button>
      {selected && <span className="aac-check" aria-hidden="true"><Check size={14} strokeWidth={3} /></span>}
      {!button.isDefault && (
        <button className="aac-edit" onClick={onEdit} aria-label={`Editar ${button.name}`} title="Editar botão">
          <Settings size={15} />
        </button>
      )}
    </div>
  );
}
