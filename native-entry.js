import { Capacitor } from "@capacitor/core";
import { TextToSpeech } from "@capacitor-community/text-to-speech";

window.KidsFunTTS = {
  isNative: Capacitor.isNativePlatform(),
  speak: async (text) => {
    await TextToSpeech.stop();
    await TextToSpeech.speak({
      text,
      lang: "en-IN",
      rate: 0.88,
      pitch: 1.08,
      volume: 1,
      queueStrategy: 0
    });
  },
  stop: () => TextToSpeech.stop()
};

import "./app.js";
