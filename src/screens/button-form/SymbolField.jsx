import { useState } from "react";
import { Smile } from "lucide-react";
import { EMOJI_PART, graphemes, isEmoji } from "../../utils/text.js";
import { MAX_SYMBOL_WORD_LENGTH } from "../../utils/validation.js";
import EmojiKeyboard from "../../components/EmojiKeyboard.jsx";
import Field from "../../components/Field.jsx";

// Campo "Emoji/Símbolo": aceita um emoji (fica só o último escolhido) ou uma palavra sem espaços.
//   onChange(valor)   valor aceite
//   onReject(texto)   o que foi escrito não serve; mostra este erro
export default function SymbolField({ label, value, error, startOpen, onChange, onReject }) {
  const [keyboardOpen, setKeyboardOpen] = useState(startOpen);

  function handleInput(event) {
    const typed = event.target.value;
    const emojis = graphemes(typed).filter((part) => EMOJI_PART.test(part));
    if (emojis.length > 0) {
      onChange(emojis[emojis.length - 1]);
      return;
    }
    if (/\s/.test(typed)) {
      onReject("Só uma palavra, sem espaços.");
      return;
    }
    if (graphemes(typed).length > MAX_SYMBOL_WORD_LENGTH) {
      onReject(`A palavra pode ter até ${MAX_SYMBOL_WORD_LENGTH} letras.`);
      return;
    }
    onChange(typed);
  }

  return (
    <Field label={label} required error={error}
      hint={<span className="field-hint">Um emoji ou uma palavra.</span>}
      after={keyboardOpen && <EmojiKeyboard value={value} onPick={onChange} />}>
      <span className="input-with-action">
        <input className={`emoji-input${isEmoji(value) ? "" : " is-word"}`} maxLength={20}
          placeholder="Ex: 💧 ou água" aria-invalid={Boolean(error)}
          value={value} onChange={handleInput} />
        <button type="button" className="input-action" aria-expanded={keyboardOpen}
          aria-label={keyboardOpen ? "Fechar teclado de emojis" : "Abrir teclado de emojis"}
          onClick={() => setKeyboardOpen(!keyboardOpen)}>
          <Smile size={22} />
        </button>
      </span>
    </Field>
  );
}
