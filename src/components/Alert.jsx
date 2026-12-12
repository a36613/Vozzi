import { CircleAlert } from "lucide-react";

// Caixa vermelha de erro. Se não houver texto, não mostra nada.
export default function Alert({ children }) {
  if (!children) return null;
  return (
    <p className="alert" role="alert">
      <CircleAlert size={18} aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
