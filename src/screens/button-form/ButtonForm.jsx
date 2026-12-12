import { useState } from "react";
import { CirclePlus, Settings, Trash2 } from "lucide-react";
import { DEFAULT_COLOR, isHexColor } from "../../utils/colors.js";
import { graphemes, words } from "../../utils/text.js";
import {
  MAX_TEXT_LENGTH, MAX_WORDS, MAX_WORD_LENGTH, shortTextError, symbolError, textError,
} from "../../utils/validation.js";
import Alert from "../../components/Alert.jsx";
import Field from "../../components/Field.jsx";
import ButtonPreview from "./ButtonPreview.jsx";
import ColorPicker from "./ColorPicker.jsx";
import SymbolField from "./SymbolField.jsx";

// Criar e editar usam o mesmo formulário. `button` vazio = criar.
export default function ButtonForm({ button, onSave, onDelete, onCancel }) {
  const editing = Boolean(button);
  const [form, setForm] = useState({
    emoji: button?.emoji || "",
    name: button?.name || "",
    text: button?.text || "",
    color: isHexColor(button?.color) ? button.color.toUpperCase() : DEFAULT_COLOR,
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  // Muda um campo e apaga o erro desse campo.
  const update = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
    setFieldErrors((current) => ({ ...current, [key]: "" }));
  };
  // Mostra um erro num campo sem mudar o valor (a tecla é "recusada").
  const flash = (key, message) => setFieldErrors((current) => ({ ...current, [key]: message }));

  // Nome: não deixa escrever uma 4.ª palavra nem palavras compridas.
  function changeName(event) {
    const value = event.target.value.replace(/^\s+/, "").replace(/\s{2,}/g, " ");
    const list = words(value);
    if (list.length > MAX_WORDS) {
      flash("name", `Máximo de ${MAX_WORDS} palavras curtas.`);
      return;
    }
    if (list.some((word) => graphemes(word).length > MAX_WORD_LENGTH)) {
      flash("name", `Cada palavra pode ter até ${MAX_WORD_LENGTH} letras.`);
      return;
    }
    update("name", value);
  }

  // Texto que o botão insere: até 200 carateres.
  function changeText(event) {
    const value = event.target.value.replace(/^\s+/, "").replace(/\s{2,}/g, " ");
    if (value.length > MAX_TEXT_LENGTH) {
      flash("text", `Máximo de ${MAX_TEXT_LENGTH} carateres.`);
      return;
    }
    update("text", value);
  }

  async function submit(event) {
    event.preventDefault();
    const errors = {
      emoji: symbolError(form.emoji),
      name: shortTextError(form.name, "o nome do botão"),
      text: textError(form.text),
    };
    if (Object.values(errors).some(Boolean)) {
      setFieldErrors(errors);
      return;
    }
    setBusy(true);
    setError("");
    try {
      await onSave(form);
    } catch (saveError) {
      setError(saveError.message);
      setBusy(false);
    }
  }

  async function remove() {
    if (!window.confirm(`Eliminar o botão "${button.name}"?`)) return;
    setBusy(true);
    try {
      await onDelete();
    } catch (deleteError) {
      setError(deleteError.message);
      setBusy(false);
    }
  }

  // No modo editar o símbolo aparece depois do nome; no modo criar, antes.
  const symbolField = (
    <SymbolField label={editing ? "Símbolo" : "Emoji"} value={form.emoji} error={fieldErrors.emoji}
      startOpen={!editing} onChange={(value) => update("emoji", value)} onReject={(message) => flash("emoji", message)} />
  );

  return (
    <main className="page page-center">
      <form className="panel form" onSubmit={submit}>
        <h1 className="panel-title">
          {editing ? <Settings className="icon-blue" size={28} /> : <CirclePlus className="icon-blue" size={28} />}
          {editing ? "Editar botão" : "Criar botão"}
        </h1>

        {editing && <ButtonPreview form={form} label="Pré-visualização" />}
        {!editing && symbolField}
        <Field label="Nome do botão" required error={fieldErrors.name}
          hint={<span className="field-hint">{words(form.name).length}/{MAX_WORDS} palavras</span>}>
          <input maxLength={44} placeholder="Ex: Ajuda" aria-invalid={Boolean(fieldErrors.name)}
            value={form.name} onChange={changeName} />
        </Field>
        {editing && symbolField}
        <Field label="Texto que o botão insere" required error={fieldErrors.text}
          hint={<span className="field-hint">{form.text.length}/{MAX_TEXT_LENGTH} carateres</span>}>
          <input maxLength={MAX_TEXT_LENGTH} placeholder="Ex: Preciso de ajuda" aria-invalid={Boolean(fieldErrors.text)}
            value={form.text} onChange={changeText} />
        </Field>

        <ColorPicker value={form.color} onChange={(color) => setForm({ ...form, color })} />

        {!editing && <ButtonPreview form={form} label="Prévia do botão" />}
        <Alert>{error}</Alert>

        <div className="form-actions">
          <button type="button" className="btn btn-outline-dark btn-block" onClick={onCancel}>Cancelar</button>
          <button className="btn btn-primary btn-block" disabled={busy}>
            {busy ? "A guardar…" : editing ? "Guardar alterações" : "Guardar"}
          </button>
        </div>
        {editing && (
          <button type="button" className="link-button danger center-self" onClick={remove} disabled={busy}>
            <Trash2 size={16} /> Eliminar botão
          </button>
        )}
      </form>
    </main>
  );
}
