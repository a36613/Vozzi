import { useEffect, useState } from "react";
import { isSpeechSupported, speakText, stopSpeaking, unlockSpeech } from "../services/speech.js";

// Liga a voz do navegador ao React: guarda se está a falar ou não.
export function useSpeech() {
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    // Algumas vozes só ficam disponíveis depois do evento "voiceschanged".
    const synth = window.speechSynthesis;
    if (!synth) return undefined;
    synth.getVoices();
    synth.addEventListener?.("voiceschanged", synth.getVoices);
    return () => {
      synth.removeEventListener?.("voiceschanged", synth.getVoices);
      synth.cancel();
    };
  }, []);

  return {
    supported: isSpeechSupported(),
    speaking,
    say(text) {
      speakText(text, () => setSpeaking(false));
      setSpeaking(true);
    },
    stop() {
      stopSpeaking();
      setSpeaking(false);
    },
    unlock: unlockSpeech,
  };
}
