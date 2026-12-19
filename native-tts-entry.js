import { TextToSpeech } from '@capacitor-community/text-to-speech';
import { StatusBar } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';
import { App } from '@capacitor/app';

// Expose native services to the standalone HTML application.
window.NativeTTS = TextToSpeech;
window.StatusBar = StatusBar;
window.NativeSplashScreen = SplashScreen;
window.NativeApp = App;

// Keep the Android status bar hidden while the learning app is running.
const hideStatusBar = () => {
  try { StatusBar.hide().catch(() => {}); } catch (e) {}
};
hideStatusBar();
window.addEventListener('load', hideStatusBar);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) hideStatusBar();
});
