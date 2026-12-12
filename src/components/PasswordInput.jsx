import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

// Campo de palavra-passe com o botão do olho para mostrar/esconder.
// Aceita os mesmos atributos de um <input> normal (required, placeholder…).
export default function PasswordInput({ value, onChange, ...props }) {
  const [visible, setVisible] = useState(false);
  return (
    <span className="input-with-action">
      <input type={visible ? "text" : "password"} value={value} onChange={onChange} {...props} />
      <button
        type="button"
        className="input-action"
        aria-label={visible ? "Esconder palavra-passe" : "Mostrar palavra-passe"}
        onClick={() => setVisible(!visible)}
      >
        {visible ? <EyeOff size={20} /> : <Eye size={20} />}
      </button>
    </span>
  );
}
