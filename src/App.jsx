import { useEffect, useState } from "react";
import { signOut } from "firebase/auth";
import { auth, isFirebaseConfigured } from "./config/firebase.js";
import { deleteUserButton, saveUserButton } from "./services/buttonsService.js";
import { saveProfileName } from "./services/profileService.js";
import { friendly } from "./services/errors.js";
import { useAuth } from "./hooks/useAuth.js";
import { useProfile } from "./hooks/useProfile.js";
import { useButtons } from "./hooks/useButtons.js";
import { useMessage } from "./hooks/useMessage.js";
import SuccessScreen from "./components/SuccessScreen.jsx";
import LoginScreen from "./screens/auth/LoginScreen.jsx";
import RegisterScreen from "./screens/auth/RegisterScreen.jsx";
import Dashboard from "./screens/dashboard/Dashboard.jsx";
import ButtonForm from "./screens/button-form/ButtonForm.jsx";
import ProfileScreen from "./screens/profile/ProfileScreen.jsx";

// A App decide QUE ecrã aparece. Os dados vêm dos hooks; o trabalho com o
// Firestore está nos services; cada ecrã está na sua pasta em screens/.
export default function App() {
  const { user, loading: authLoading } = useAuth();
  const [authView, setAuthView] = useState("login");     // login | register
  // dashboard | new | edit | profile | userCreated | buttonCreated
  const [view, setView] = useState("dashboard");
  const [editing, setEditing] = useState(null);
  const profile = useProfile(user, () => setView("userCreated"));
  const { buttons, loading: loadingButtons, error: buttonsError } = useButtons(user);
  const message = useMessage();

  // Ao sair da conta volta tudo ao início.
  useEffect(() => {
    if (!user) {
      setAuthView("login");
      setView("dashboard");
    }
  }, [user]);

  if (!isFirebaseConfigured) {
    return (
      <main className="page page-center">
        <section className="panel">
          <h1 className="panel-title">Vozzi</h1>
          <p>Configura os valores Firebase em <code>.env.local</code> e reinicia o Vite.</p>
        </section>
      </main>
    );
  }

  if (authLoading) return <main className="page page-center"><p className="muted">A verificar a sessão…</p></main>;

  if (!user) {
    return authView === "register"
      ? <RegisterScreen onCancel={() => setAuthView("login")} />
      : <LoginScreen onRegister={() => setAuthView("register")} />;
  }

  const goHome = () => { setEditing(null); setView("dashboard"); };

  switch (view) {
    case "userCreated":
      return <SuccessScreen title="Utilizador criado!"
        text="O utilizador foi criado com sucesso. Agora pode avançar para a comunicação."
        action="Voltar à comunicação" onAction={goHome} />;
    case "buttonCreated":
      return <SuccessScreen title="Botão criado!"
        text="O botão foi criado com sucesso e já está disponível na comunicação."
        action="Voltar à comunicação" onAction={goHome} />;
    case "new":
      return <ButtonForm onCancel={goHome}
        onSave={(form) => saveUserButton(user.uid, null, form)
          .then(() => setView("buttonCreated"), friendly("Criar botão"))} />;
    case "edit":
      return <ButtonForm button={editing} onCancel={goHome}
        onSave={(form) => saveUserButton(user.uid, editing.id, form).then(goHome, friendly("Editar botão"))}
        onDelete={() => deleteUserButton(user.uid, editing.id).then(() => {
          message.removeButton(editing.id);
          goHome();
        }, friendly("Eliminar botão"))} />;
    case "profile":
      return <ProfileScreen email={user.email || ""} name={profile.name} onBack={goHome}
        onSave={(name) => saveProfileName(user.uid, name).catch(friendly("Guardar perfil"))}
        onSignOut={() => { message.clear(); signOut(auth); }} />;
    default:
      return <Dashboard name={profile.name} buttons={buttons} loading={loadingButtons}
        loadError={buttonsError || profile.error}
        message={message}
        onNewButton={() => setView("new")}
        onEditButton={(button) => { setEditing(button); setView("edit"); }}
        onProfile={() => setView("profile")} />;
  }
}
