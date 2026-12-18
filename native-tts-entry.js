import { TextToSpeech } from '@capacitor-community/text-to-speech';
import { StatusBar } from '@capacitor/status-bar';

// Expose the native Android TTS bridge to the existing standalone HTML app.
window.NativeTTS = TextToSpeech;
window.StatusBar = StatusBar;
