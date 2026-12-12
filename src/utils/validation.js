// Limites e validação dos campos de um botão.
// Se mudares um limite aqui, muda também o firestore.rules (validUserButton),
// senão o Firestore recusa o que o formulário deixa passar.
import { graphemes, isEmoji, words, cleanSpaces } from "./text.js";

// Símbolo: um emoji OU uma palavra. Nome: até 3 palavras curtas.
export const MAX_WORDS = 3;
export const MAX_WORD_LENGTH = 14;
export const MAX_SYMBOL_WORD_LENGTH = 12;
export const MAX_TEXT_LENGTH = 200;

const SINGLE_WORD = new RegExp(`^[\\p{L}\\p{N}][\\p{L}\\p{N}'-]{0,${MAX_SYMBOL_WORD_LENGTH - 1}}$`, "u");

// Cada função devolve "" se estiver tudo bem, ou a mensagem de erro a mostrar.

export function symbolError(value) {
  const symbol = (value || "").trim();
  if (!symbol) return "Escolhe um emoji ou escreve uma palavra.";
  if (isEmoji(symbol) || SINGLE_WORD.test(symbol)) return "";
  return `Usa um só emoji ou uma palavra (até ${MAX_SYMBOL_WORD_LENGTH} letras).`;
}

export function shortTextError(value, what) {
  const list = words(value);
  if (list.length === 0) return `Escreve ${what}.`;
  if (list.length > MAX_WORDS) return `Usa no máximo ${MAX_WORDS} palavras.`;
  if (list.some((word) => graphemes(word).length > MAX_WORD_LENGTH)) {
    return `Cada palavra pode ter até ${MAX_WORD_LENGTH} letras.`;
  }
  return "";
}

// Texto que o botão insere: até 200 carateres, sem limite de palavras.
export function textError(value) {
  const text = cleanSpaces(value);
  if (!text) return "Escreve o texto que o botão insere.";
  if (text.length > MAX_TEXT_LENGTH) return `Usa no máximo ${MAX_TEXT_LENGTH} carateres.`;
  return "";
}
