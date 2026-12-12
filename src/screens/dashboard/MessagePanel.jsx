import { useEffect, useRef, useState } from "react";
import { Check, Copy, LoaderCircle, Square, Trash2, Undo2, Volume2, X } from "lucide-react";
import { normalizeText } from "../../services/ai.js";
import { useSpeech } from "../../hooks/useSpeech.js";
import Alert from "../../components/Alert.jsx";

// Só se normaliza quando a frase foi montada com dois ou mais botões.
// Uma palavra sozinha ou texto escrito à mão é dito tal como está.
const MIN_CHIPS_TO_NORMALIZE = 2;

// Painel "A tua mensagem": chips, caixa de texto e botões Falar / Copiar / Desfazer / Limpar.
export default function MessagePanel({ message }) {
  const speech = useSpeech();
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [copied, setCopied] = useState(false);
  const [preparing, setPreparing] = useState(false);
  const output = message.normalized || message.original;
  const hasMessage = Boolean(message.original);
  const hasChips = message.chips.length > 0;

  // Frase atual, para saber se mudou enquanto o Gemini respondia.
  const latestOriginal = useRef(message.original);
  latestOriginal.current = message.original;

  // Quando a frase muda, apaga avisos antigos.
  useEffect(() => { setCopied(false); setError(""); setNotice(""); }, [message.original]);

  async function speak() {
    if (!speech.supported) {
      setError("Este navegador não suporta reprodução de voz.");
      return;
    }
    if (speech.speaking) {
      speech.stop();
      return;
    }
    setError("");
    setNotice("");

    const needsNormalizing = message.chips.length >= MIN_CHIPS_TO_NORMALIZE && !message.normalized;
    if (!needsNormalizing) {
      speech.say(output);
      return;
    }

    speech.unlock();
    const original = message.original;
    setPreparing(true);
    let spoken = original;
    try {
      spoken = await normalizeText(original);
      if (latestOriginal.current === original) message.setNormalized(spoken);
    } catch (normalizationError) {
      console.warn("[Vozzi] Normalizar", normalizationError);
      setNotice("Não foi possível normalizar. Foi dita a frase original.");
    } finally {
      setPreparing(false);
    }
    // Se a mensagem mudou enquanto esperávamos, não falar uma frase antiga.
    if (latestOriginal.current === original) speech.say(spoken);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setError("");
    } catch {
      setError("Não foi possível copiar. Usa HTTPS e verifica as permissões do navegador.");
    }
  }

  return (
    <section className="panel message-panel" aria-labelledby="message-title">
      <div className="message-heading">
        <h2 id="message-title">A tua mensagem</h2>
        {hasMessage && !hasChips && (
          <button className="link-button muted-link" onClick={message.clear}>
            <Trash2 size={16} /> Limpar
          </button>
        )}
      </div>

      {hasChips && (
        <ul className="chips">
          {message.chips.map((chip) => (
            <li className="chip" key={chip.key}>
              {chip.label}
              <button onClick={() => message.remove(chip.key)} aria-label={`Remover ${chip.label}`}>
                <X size={18} strokeWidth={2.4} />
              </button>
            </li>
          ))}
        </ul>
      )}

      {!hasChips ? (
        <div className="message-input-wrap">
          <textarea className="message-input" aria-label="Escrever mensagem" rows={3} maxLength={500}
            placeholder="Escreve a mensagem aqui…" value={message.typed}
            onChange={(event) => message.setTyped(event.target.value)} />
          <span className="counter">{message.typed.length}/500</span>
        </div>
      ) : (
        <div className="message-text">
          <span className="muted small">{message.normalized ? "Texto normalizado" : "Texto original"}</span>
          <p className="message-output">{output}</p>
        </div>
      )}

      <div className="message-actions">
        {hasChips && (
          <>
            <button className="btn btn-outline" onClick={message.undo}><Undo2 size={20} /> Desfazer</button>
            <button className="btn btn-outline" onClick={message.clear}><Trash2 size={20} /> Limpar</button>
          </>
        )}
        <button className={`btn ${hasChips ? "btn-dark" : "btn-soft"}`} onClick={speak}
          disabled={!hasMessage || preparing} aria-live="polite">
          {preparing && <><LoaderCircle size={20} className="spin" /> A preparar…</>}
          {!preparing && speech.speaking && <><Square size={20} /> Parar</>}
          {!preparing && !speech.speaking && <><Volume2 size={20} /> {hasChips ? "Falar" : "Ouvir"}</>}
        </button>
        <button className={`btn ${hasChips ? "btn-outline" : "btn-soft"}${copied ? " copied" : ""}`}
          onClick={copy} disabled={!hasMessage}>
          <Copy size={20} /> Copiar
          {copied && <span className="copied-check" aria-hidden="true"><Check size={12} strokeWidth={3} /></span>}
        </button>
      </div>
      <Alert>{error}</Alert>
      {notice && <p className="message-notice" role="status">{notice}</p>}
    </section>
  );
}
