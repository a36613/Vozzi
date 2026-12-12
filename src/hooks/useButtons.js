import { useEffect, useState } from "react";
import { watchButtons } from "../services/buttonsService.js";
import { errorMessage } from "../services/errors.js";

const byName = (a, b) => String(a.name).localeCompare(String(b.name), "pt");

// Lista de botões a mostrar: primeiro os pré-definidos, depois os do utilizador,
// cada grupo por ordem alfabética. Atualiza sozinha quando o Firestore muda.
export function useButtons(user) {
  const [buttons, setButtons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) {
      setButtons([]);
      setLoading(false);
      return undefined;
    }
    setLoading(true);
    setError("");
    // Só mostramos a lista quando as duas coleções já responderam.
    const results = { own: null, defaults: null };

    function publish() {
      if (!results.own || !results.defaults) return;
      setButtons([...results.defaults.sort(byName), ...results.own.sort(byName)]);
      setLoading(false);
    }

    return watchButtons(user.uid, {
      onDefaults(list) { results.defaults = list; publish(); },
      onOwn(list) { results.own = list; publish(); },
      onError(loadError, key) {
        setError(errorMessage(loadError, `Ler botões (${key})`));
        results[key] = results[key] || [];
        publish();
      },
    });
  }, [user]);

  return { buttons, loading, error };
}
