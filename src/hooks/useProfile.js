import { useEffect, useState } from "react";
import { ensureUserProfile, watchProfileName } from "../services/profileService.js";
import { errorMessage } from "../services/errors.js";

// Nome escrito no registo. Fica aqui até o Firebase confirmar a conta nova,
// para que o perfil seja gravado só num sítio (neste hook).
let pendingProfileName = null;

// Chamado pelo ecrã de registo: antes de criar a conta (com o nome)
// e, se a criação falhar, outra vez com null.
export function rememberSignupName(name) {
  pendingProfileName = name;
}

// Nome do perfil (users/{uid}) do utilizador com sessão.
// onSignupFinished é chamado uma vez quando a conta acabou de ser criada.
export function useProfile(user, onSignupFinished) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setError("");
    if (!user) {
      setName("");
      return undefined;
    }
    const nameFromSignup = pendingProfileName;
    pendingProfileName = null;
    if (nameFromSignup !== null) onSignupFinished?.();

    ensureUserProfile(user, nameFromSignup)
      .then((profile) => setName(profile.name))
      .catch((profileError) => setError(errorMessage(profileError, "Ler perfil")));
    return watchProfileName(user.uid, setName);
  }, [user]);

  return { name, error };
}
