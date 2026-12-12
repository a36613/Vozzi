// Tudo o que lê ou grava botões no Firestore.
//
// Estrutura:
//   buttons/{id}                  botões pré-definidos (só leitura na app)
//     color, icon, isDefault, name, text
//   users/{uid}/ubuttons/{id}     botões criados pelo utilizador
//     color, emoji, name, text
import { addDoc, collection, deleteDoc, doc, onSnapshot, updateDoc } from "firebase/firestore";
import { db } from "../config/firebase.js";
import { cleanSpaces } from "../utils/text.js";
import { USERS } from "./profileService.js";

export const DEFAULT_BUTTONS = "buttons";
export const USER_BUTTONS = "ubuttons";

export const userButtonsRef = (uid) => collection(db, USERS, uid, USER_BUTTONS);
export const userButtonRef = (uid, id) => doc(db, USERS, uid, USER_BUTTONS, id);

// Converte um documento do Firestore no formato que a interface usa:
// { id, emoji, name, text, color, isDefault }
// Nos pré-definidos o símbolo chama-se "icon"; nos do utilizador, "emoji".
const toButton = (isDefault) => (item) => {
  const data = item.data();
  return {
    id: item.id,
    emoji: (isDefault ? data.icon : data.emoji) || "",
    name: data.name || "",
    text: data.text || "",
    color: data.color || "",
    isDefault,
  };
};

// Ouve as duas coleções em tempo real.
// onDefaults / onOwn recebem a lista já convertida; onError recebe (erro, "defaults" | "own").
// Devolve uma função que pára de ouvir as duas.
export function watchButtons(uid, { onDefaults, onOwn, onError }) {
  const stopDefaults = onSnapshot(
    collection(db, DEFAULT_BUTTONS),
    (snapshot) => onDefaults(snapshot.docs.map(toButton(true))),
    (error) => onError(error, "defaults"),
  );
  const stopOwn = onSnapshot(
    userButtonsRef(uid),
    (snapshot) => onOwn(snapshot.docs.map(toButton(false))),
    (error) => onError(error, "own"),
  );
  return () => {
    stopDefaults();
    stopOwn();
  };
}

// id vazio = criar botão novo; com id = editar o existente.
export function saveUserButton(uid, id, fields) {
  const data = {
    color: fields.color,
    emoji: fields.emoji.trim(),
    name: cleanSpaces(fields.name),
    text: cleanSpaces(fields.text),
  };
  return id ? updateDoc(userButtonRef(uid, id), data) : addDoc(userButtonsRef(uid), data);
}

export const deleteUserButton = (uid, id) => deleteDoc(userButtonRef(uid, id));
