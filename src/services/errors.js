// Traduz os erros do Firebase para mensagens que o utilizador entende.
// `where` só aparece na consola do navegador, para ajudar a encontrar a origem.
export function errorMessage(error, where = "") {
  console.error(`[Vozzi] ${where}`, error?.code, error?.message, error);
  const messages = {
    "permission-denied": "Sem permissão para aceder aos dados. Confirma as regras do Firestore.",
    "auth/invalid-credential": "Email ou palavra-passe incorretos.",
    "auth/invalid-email": "O email não é válido.",
    "auth/email-already-in-use": "Já existe uma conta com este email.",
    "auth/weak-password": "A palavra-passe tem de ter pelo menos 6 caracteres.",
    "auth/missing-password": "Escreve a palavra-passe.",
    "auth/too-many-requests": "Demasiadas tentativas. Espera um pouco e tenta de novo.",
    "auth/operation-not-allowed": "Ativa o método Email/palavra-passe na consola Firebase (Authentication).",
    unavailable: "Não foi possível contactar o serviço. Verifica a ligação à Internet.",
    unauthenticated: "A sessão terminou. Entra outra vez na tua conta.",
    "auth/user-token-expired": "A sessão terminou. Entra outra vez na tua conta.",
    "appCheck/recaptcha-error": "Falhou a verificação de segurança (reCAPTCHA). Confirma a chave e os domínios.",
    "appCheck/throttled": "Demasiadas verificações de segurança falhadas. Espera um pouco e tenta outra vez.",
    "auth/network-request-failed": "Sem ligação à Internet. Verifica a rede e tenta outra vez.",
  };
  return messages[error?.code]
    || error?.message
    || "Ocorreu um erro. Tenta novamente.";
}

// Para usar em .then(ok, friendly("Criar botão")): transforma o erro do Firebase
// num Error com a mensagem traduzida, que o formulário mostra.
export const friendly = (where) => (error) => { throw new Error(errorMessage(error, where)); };
