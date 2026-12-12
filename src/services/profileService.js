// Tudo o que lê ou grava o perfil do utilizador no Firestore.
//   users/{uid}    { name }
import { doc, getDoc, onSnapshot, setDoc } from "firebase/firestore";
import { db } from "../config/firebase.js";

export const USERS = "users";

export const userRef = (uid) => doc(db, USERS, uid);

// Garante que existe users/{uid} com o campo name.
// Conta nova: grava o nome do registo. Conta antiga sem perfil: usa a parte do email antes do @.
export async function ensureUserProfile(user, name) {
  const ref = userRef(user.uid);
  const snapshot = await getDoc(ref);
  if (snapshot.exists() && !name) return snapshot.data();
  const profile = {
    name: (name || snapshot.data()?.name || user.email?.split("@")[0] || "Utilizador").trim(),
  };
  await setDoc(ref, profile);
  return profile;
}

export const saveProfileName = (uid, name) => setDoc(userRef(uid), { name: name.trim() });

// Fica a "ouvir" o perfil: chama onName sempre que o nome muda.
// Devolve uma função que pára de ouvir.
export const watchProfileName = (uid, onName) =>
  onSnapshot(userRef(uid), (snapshot) => onName(snapshot.data()?.name || ""), () => {});
