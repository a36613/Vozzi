import { Check } from "lucide-react";

// Ecrã de confirmação com um visto grande, título, texto e um botão.
export default function SuccessScreen({ title, text, action, onAction }) {
  return (
    <main className="page page-center">
      <section className="panel success-panel">
        <span className="success-icon"><Check size={44} strokeWidth={2.2} /></span>
        <h1>{title}</h1>
        <p className="muted">{text}</p>
        <button className="btn btn-primary btn-block" onClick={onAction}>{action}</button>
      </section>
    </main>
  );
}
