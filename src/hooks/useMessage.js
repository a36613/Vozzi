import { useRef, useState } from "react";

// Estado da mensagem que está a ser montada.
// É usado na App (e não no Dashboard) para não se perder ao abrir outro ecrã.
//
//   chips       pedaços escolhidos: { key, buttonId, label, text }
//   typed       texto escrito à mão (quando ainda não há chips)
//   original    frase montada: textos dos chips + texto escrito
//   normalized  versão arrumada pelo Gemini ("" se ainda não houver)
export function useMessage() {
  const [chips, setChips] = useState([]);
  const [typed, setTyped] = useState("");
  const [normalized, setNormalized] = useState("");
  const counter = useRef(0);

  const original = [...chips.map((chip) => chip.text), typed.trim()].filter(Boolean).join(" ");

  // Sempre que os chips mudam, a versão normalizada deixa de valer.
  function change(next) {
    setChips(next);
    setNormalized("");
  }

  function newChip(label, text, buttonId = null) {
    counter.current += 1;
    return { key: counter.current, buttonId, label, text };
  }

  return {
    chips, typed, normalized, original,
    setNormalized,
    setTyped(value) { setTyped(value); setNormalized(""); },
    // Clicar num botão já escolhido tira-o da mensagem.
    toggle(button) {
      if (chips.some((chip) => chip.buttonId === button.id)) {
        change(chips.filter((chip) => chip.buttonId !== button.id));
        return;
      }
      const pending = typed.trim() ? [newChip(typed.trim(), typed.trim())] : [];
      setTyped("");
      change([...chips, ...pending, newChip(button.name, button.text, button.id)]);
    },
    remove(key) { change(chips.filter((chip) => chip.key !== key)); },
    removeButton(buttonId) { change(chips.filter((chip) => chip.buttonId !== buttonId)); },
    undo() {
      if (typed.trim()) { setTyped(""); setNormalized(""); return; }
      change(chips.slice(0, -1));
    },
    clear() { setTyped(""); change([]); },
  };
}
