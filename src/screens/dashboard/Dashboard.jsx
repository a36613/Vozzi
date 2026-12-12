import { CirclePlus } from "lucide-react";
import Alert from "../../components/Alert.jsx";
import Logo from "../../components/Logo.jsx";
import ButtonGrid from "./ButtonGrid.jsx";
import MessagePanel from "./MessagePanel.jsx";

// Ecrã principal: barra de topo, grelha de botões e painel da mensagem.
// Este ficheiro só monta as peças; a lógica de cada parte está no seu ficheiro.
export default function Dashboard({ name, buttons, loading, loadError, message, onNewButton, onEditButton, onProfile }) {
  const initial = (name || "U").trim().charAt(0).toUpperCase();

  return (
    <div className="dashboard">
      <header className="topbar">
        <Logo />
        <button className="avatar-button" onClick={onProfile} aria-label="Abrir perfil" title="O teu perfil">
          <span className="avatar">{initial}</span>
        </button>
      </header>

      <main className="page page-dashboard">
        <h1 className="page-title">{name ? `Olá, ${name.split(" ")[0]}!` : "Olá!"}</h1>
        <p className="muted page-subtitle">Escolhe os teus botões para comunicar.</p>

        <div className="section-heading">
          <h2>Os teus botões</h2>
          <button className="link-button" onClick={onNewButton}>
            <CirclePlus size={24} /> Novo botão
          </button>
        </div>

        <Alert>{loadError}</Alert>
        {loading
          ? <p className="muted">A carregar botões…</p>
          : <ButtonGrid buttons={buttons} chips={message.chips} onToggle={message.toggle} onEdit={onEditButton} />}
        {!loading && buttons.length === 0 && !loadError && (
          <p className="muted">Ainda não tens botões. Carrega em “Novo botão” para criares o primeiro.</p>
        )}

        <MessagePanel message={message} />
      </main>
    </div>
  );
}
