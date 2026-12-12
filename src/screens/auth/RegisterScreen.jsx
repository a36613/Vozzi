import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { CirclePlus } from "lucide-react";
import { auth } from "../../config/firebase.js";
import { errorMessage } from "../../services/errors.js";
import { rememberSignupName } from "../../hooks/useProfile.js";
import Alert from "../../components/Alert.jsx";
import Field from "../../components/Field.jsx";
import PasswordInput from "../../components/PasswordInput.jsx";

// Ecrã "Criar utilizador".
export default function RegisterScreen({ onCancel }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const mismatch = repeat.length > 0 && repeat !== password;

  async function submit(event) {
    event.preventDefault();
    if (password !== repeat) {
      setError("As palavras-passe não coincidem.");
      return;
    }
    setBusy(true);
    setError("");
    // Guarda o nome ANTES de criar a conta: o Firebase inicia sessão logo a seguir,
    // e o useProfile precisa do nome para gravar o perfil e mostrar "Utilizador criado!".
    rememberSignupName(name.trim());
    try {
      await createUserWithEmailAndPassword(auth, email.trim(), password);
    } catch (authError) {
      rememberSignupName(null);
      setError(errorMessage(authError, "Criar conta"));
      setBusy(false);
    }
  }

  return (
    <main className="page page-center">
      <form className="panel form" onSubmit={submit}>
        <h1 className="panel-title"><CirclePlus className="icon-blue" size={28} /> Criar utilizador</h1>
        <div>
          <h2 className="form-section">Dados de acesso</h2>
          <p className="muted small">Preenche os campos obrigatórios para criar a conta do utilizador.</p>
        </div>
        <Field label="Nome" required>
          <input autoComplete="name" required maxLength={80} placeholder="Ex: Derek Stingley Jr"
            value={name} onChange={(event) => setName(event.target.value)} />
        </Field>
        <Field label="Email" required>
          <input type="email" autoComplete="email" required placeholder="Ex: user123@gmail.com"
            value={email} onChange={(event) => setEmail(event.target.value)} />
        </Field>
        <Field label="Palavra-passe" required>
          <PasswordInput required minLength={6} autoComplete="new-password" placeholder="Mínimo 6 caracteres"
            value={password} onChange={(event) => setPassword(event.target.value)} />
        </Field>
        <Field label="Repetir palavra-passe" required error={mismatch ? "As palavras-passe não coincidem." : ""}>
          <PasswordInput required minLength={6} autoComplete="new-password" placeholder="Repete a palavra-passe"
            aria-invalid={mismatch} className={mismatch ? "invalid" : ""}
            value={repeat} onChange={(event) => setRepeat(event.target.value)} />
        </Field>
        <Alert>{error}</Alert>
        <div className="form-actions">
          <button type="button" className="btn btn-outline-dark btn-block" onClick={onCancel}>Cancelar</button>
          <button className="btn btn-primary btn-block" disabled={busy || mismatch}>
            {busy ? "A criar…" : "Criar utilizador"}
          </button>
        </div>
      </form>
    </main>
  );
}
