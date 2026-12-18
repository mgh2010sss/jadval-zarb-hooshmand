import { TextToSpeech } from '@capacitor-community/text-to-speech';
import { StatusBar } from '@capacitor/status-bar';

// Expose native services to the standalone HTML application.
window.NativeTTS = TextToSpeech;
window.StatusBar = StatusBar;

// Keep the Android status bar hidden while the learning app is running.
const hideStatusBar = () => {
  try { StatusBar.hide().catch(() => {}); } catch (e) {}
};
hideStatusBar();
window.addEventListener('load', hideStatusBar);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) hideStatusBar();
});
