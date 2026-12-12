import { useEffect, useRef } from "react";
import "emoji-picker-element";

// Teclado de emojis da app, com todos os emojis suportados pelo dispositivo.

const EMOJI_DATA =
  "https://cdn.jsdelivr.net/npm/emoji-picker-element-data@^1/pt/cldr/data.json";

const TEXTOS_PT = {
  categories: {
    custom: "Personalizados",
    "smileys-emotion": "Sentimentos",
    "people-body": "Pessoas",
    "animals-nature": "Animais e natureza",
    "food-drink": "Comida e bebida",
    "travel-places": "Lugares e viagens",
    activities: "Atividades",
    objects: "Objetos",
    symbols: "Símbolos",
    flags: "Bandeiras",
  },
  categoriesLabel: "Categorias",
  emojiUnsupportedMessage: "O teu navegador não suporta emojis a cores.",
  favoritesLabel: "Favoritos",
  loadingMessage: "A carregar…",
  networkErrorMessage: "Não foi possível carregar os emojis.",
  regionLabel: "Teclado de emojis",
  searchDescription:
    "Quando houver resultados, usa as setas para selecionar e Enter para escolher.",
  searchLabel: "Pesquisar",
  searchResultsLabel: "Resultados da pesquisa",
  skinToneDescription:
    "Quando aberto, usa as setas para selecionar e Enter para escolher.",
  skinToneLabel: "Escolher tom de pele (atual: {skinTone})",
  skinTones: ["Padrão", "Claro", "Médio-claro", "Médio", "Médio-escuro", "Escuro"],
  skinTonesLabel: "Tons de pele",
};

export default function EmojiKeyboard({ value, onPick }) {
  const pickerRef = useRef(null);

  useEffect(() => {
    pickerRef.current.i18n = TEXTOS_PT;
  }, []);

  useEffect(() => {
    const picker = pickerRef.current;
    const escolher = (event) => onPick?.(event.detail.unicode);

    picker.addEventListener("emoji-click", escolher);
    return () => picker.removeEventListener("emoji-click", escolher);
  }, [onPick]);

  return (
    <div>
      {value && <p>Emoji escolhido: {value}</p>}
      <emoji-picker
        ref={pickerRef}
        locale="pt"
        data-source={EMOJI_DATA}
        style={{ width: "100%", height: "350px" }}
      />
    </div>
  );
}