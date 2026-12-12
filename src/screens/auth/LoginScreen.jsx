import { useState } from "react";
import { sendPasswordResetEmail, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../config/firebase.js";
import { errorMessage } from "../../services/errors.js";
import Alert from "../../components/Alert.jsx";
import Field from "../../components/Field.jsx";
import Logo from "../../components/Logo.jsx";
import PasswordInput from "../../components/PasswordInput.jsx";

// Ecrã de entrada. Quando o login corre bem não fazemos nada aqui:
// o useAuth (na App) recebe o utilizador e a App muda de ecrã sozinha.
export default function LoginScreen({ onRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (authError) {
      setError(errorMessage(authError, "Login"));
      setBusy(false);
    }
  }

  async function resetPassword() {
    if (!email.trim()) {
      setError("Escreve o teu email para receber o link.");
      return;
    }
    setError("");
    try {
      await sendPasswordResetEmail(auth, email.trim());
      setNotice("Se existir uma conta com este email, vais receber um link para mudar a palavra-passe.");
    } catch (authError) {
      setError(errorMessage(authError, "Recuperar palavra-passe"));
    }
  }

  return (
    <main className="page page-login">
      <div className="login-logo"><Logo size="large" /></div>
      <h1 className="page-title">Efetuar login</h1>
      <p className="muted page-subtitle">Entra na tua conta para comunicar.</p>

      <form className="panel form" onSubmit={submit}>
        <Field label="Email">
          <input type="email" autoComplete="email" required placeholder="Ex: user123@gmail.com"
            value={email} onChange={(event) => setEmail(event.target.value)} />
        </Field>
        <Field label="Palavra-passe">
          <PasswordInput required minLength={6} autoComplete="current-password"
            placeholder="Introduz a tua palavra-passe"
            value={password} onChange={(event) => setPassword(event.target.value)} />
        </Field>
        <button type="button" className="link-button forgot" onClick={resetPassword}>
          Esqueci-me da palavra-passe
        </button>
        <Alert>{error}</Alert>
        {notice && <p className="notice" role="status">{notice}</p>}
        <button className="btn btn-primary btn-block" disabled={busy}>
          {busy ? "A entrar…" : "Efetuar login"}
        </button>
      </form>

      <p className="muted center login-question">Ainda não tens conta?</p>
      <button className="btn btn-outline btn-block" onClick={onRegister}>Criar novo utilizador</button>
    </main>
  );
}
