// Voz do navegador (Web Speech API). Não usa Internet nem Firebase.

export const isSpeechSupported = () => typeof window !== "undefined" && "speechSynthesis" in window;

// Escolhe uma voz portuguesa: primeiro pt-PT, depois qualquer pt-*.
export function portugueseVoice() {
  const voices = window.speechSynthesis?.getVoices() || [];
  return voices.find((voice) => voice.lang?.toLowerCase().replace("_", "-") === "pt-pt")
    || voices.find((voice) => voice.lang?.toLowerCase().startsWith("pt"))
    || null;
}

// Diz o texto em voz alta. onDone é chamado quando acaba (ou falha).
export function speakText(text, onDone) {
  const speech = new SpeechSynthesisUtterance(text);
  const voice = portugueseVoice();
  if (voice) speech.voice = voice;
  speech.lang = voice?.lang || "pt-PT";
  speech.rate = 0.95;
  speech.onend = onDone;
  speech.onerror = onDone;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);
}

export function stopSpeaking() {
  window.speechSynthesis.cancel();
}

// iPhone/Safari só deixa falar dentro do clique. Uma fala vazia agora
// "desbloqueia" a voz para a frase que chega depois (por exemplo, do Gemini).
export function unlockSpeech() {
  const unlock = new SpeechSynthesisUtterance(" ");
  unlock.volume = 0;
  window.speechSynthesis.speak(unlock);
}
