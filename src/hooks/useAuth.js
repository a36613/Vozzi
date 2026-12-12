import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../config/firebase.js";

// Diz quem tem sessão iniciada.
//   user     objeto do Firebase Auth (ou null se ninguém entrou)
//   loading  true enquanto o Firebase ainda está a verificar a sessão guardada
export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return undefined;
    }
    // onAuthStateChanged devolve a função que pára de ouvir; o React chama-a ao desmontar.
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
  }, []);

  return { user, loading };
}
