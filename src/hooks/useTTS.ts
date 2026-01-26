import { useCallback, useEffect, useState, useMemo } from "react";

interface UseTTSOptions {
  lang?: string;
  rate?: number;
  pitch?: number;
}

// Check if browser supports speech synthesis
const checkSupport = () => {
  if (typeof window === "undefined") return false;
  return "speechSynthesis" in window;
};

export function useTTS(options: UseTTSOptions = {}) {
  const { lang = "ko-KR", rate = 0.9, pitch = 1 } = options;
  const isSupported = useMemo(() => checkSupport(), []);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (!isSupported) return;

    // Load voices
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, [isSupported]);

  const getKoreanVoice = useCallback(() => {
    // Try to find a Korean voice
    const koreanVoice = voices.find(
      (voice) =>
        voice.lang === "ko-KR" ||
        voice.lang === "ko_KR" ||
        voice.lang.startsWith("ko")
    );
    return koreanVoice || null;
  }, [voices]);

  const speak = useCallback(
    (text: string) => {
      if (!isSupported || !text) return;

      // Cancel any ongoing speech
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = rate;
      utterance.pitch = pitch;

      // Try to use Korean voice if available
      const koreanVoice = getKoreanVoice();
      if (koreanVoice) {
        utterance.voice = koreanVoice;
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    },
    [isSupported, lang, rate, pitch, getKoreanVoice]
  );

  const stop = useCallback(() => {
    if (isSupported) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [isSupported]);

  return {
    speak,
    stop,
    isSpeaking,
    isSupported,
    voices,
    koreanVoice: getKoreanVoice(),
  };
}
