import { CircleAlert } from "lucide-react";

// Campo de formulário com rótulo, asterisco de obrigatório, dica e erro.
// O input vai dentro (children). `after` aparece por baixo de tudo
// (usado para o teclado de emojis).
export default function Field({ label, required, error, children, hint, after }) {
  return (
    <div className="field">
      <label className="field-main">
        <span className="field-label">
          {label}
          {required && <span className="required" aria-hidden="true"> *</span>}
        </span>
        {children}
      </label>
      {hint}
      {error && <FieldError>{error}</FieldError>}
      {after}
    </div>
  );
}

export function FieldError({ children }) {
  return (
    <span className="field-error" role="alert">
      <CircleAlert size={16} aria-hidden="true" />
      {children}
    </span>
  );
}
