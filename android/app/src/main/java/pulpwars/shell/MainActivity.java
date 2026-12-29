package pulpwars.shell;

import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import androidx.core.splashscreen.SplashScreen;
import com.getcapacitor.BridgeActivity;

/**
 * The app's one screen: Capacitor's WebView with the game in it. What the
 * Back button and the background do is in the page
 * (src/app/android-shell-v7.ts); docs/ANDROID.md describes the whole.
 */
public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        SplashScreen.installSplashScreen(this);
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        // No WebView on this device: Capacitor shows its own notice.
        if (getBridge() == null) return;
        // The game sets its own text sizes; the system's font scale would
        // push words out of the match's compact bars.
        getBridge().getWebView().getSettings().setTextZoom(100);
    }
}
