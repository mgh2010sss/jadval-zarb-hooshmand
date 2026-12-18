import { TextToSpeech } from '@capacitor-community/text-to-speech';

// Expose the native Android TTS bridge to the existing standalone HTML app.
window.NativeTTS = TextToSpeech;
