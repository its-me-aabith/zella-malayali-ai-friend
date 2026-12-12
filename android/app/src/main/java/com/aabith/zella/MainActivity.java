package com.aabith.zella;

import android.Manifest;
import android.app.KeyguardManager;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.media.projection.MediaProjectionManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.util.Base64;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;

import androidx.biometric.BiometricManager;
import androidx.biometric.BiometricPrompt;
import androidx.core.content.ContextCompat;
import androidx.fragment.app.FragmentActivity;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.lang.ref.WeakReference;
import java.util.ArrayList;
import java.util.Locale;

/** ZELLA offline Android shell. Created by Aabith.
 *  Wraps the bundled web UI in a WebView; native bridges provide speech,
 *  floating avatar, fingerprint lock, screen assist and wake alarm.
 *
 *  WebView security (v1.1.0): the UI loads from file:///android_asset/ so
 *  existing users keep their localStorage (XP/profile live under the file
 *  origin — moving to WebViewAssetLoader's https origin would wipe it).
 *  To keep that safe with the minimal file access assets need:
 *  - allowFileAccess=true (assets), but allowFileAccessFromFileURLs and
 *    allowUniversalAccessFromFileURLs stay false;
 *  - navigation away from android_asset is blocked / sent to the browser;
 *  - shouldInterceptRequest blocks every file:// subresource outside
 *    android_asset;
 *  - every bridge method checks the current page is an android_asset page;
 *  - camera/mic permission requests are granted only to the file origin
 *    and only for video/audio capture, with runtime permission held. */
public class MainActivity extends FragmentActivity {
    private static final String ASSET_PREFIX = "file:///android_asset/";
    private static WeakReference<MainActivity> instanceRef;

    private WebView web;
    private FrameLayout root;
    private View lockView;
    private TextToSpeech tts;
    private boolean ttsReady = false;
    private SpeechRecognizer recognizer;
    private ValueCallback<Uri[]> fileCallback;
    private volatile String currentUrl = "";
    private boolean unlocked = false;
    private boolean promptShowing = false;
    private long backgroundedAt = 0;
    private boolean pendingEnableLock = false;

    private static final int REQ_PERMS = 41;
    private static final int REQ_FILE = 42;
    private static final int REQ_CAPTURE = 43;
    private static final int REQ_DEVICE_CREDENTIAL = 44;
    private static final long RELOCK_AFTER_MS = 30_000;

    // ---- screen-capture callbacks from ScreenCaptureService ----
    static void onScreenCaptured(long time) {
        MainActivity a = instanceRef != null ? instanceRef.get() : null;
        if (a != null) a.runOnUiThread(() -> a.js(
                "window.onScreenCapture && window.onScreenCapture("
                        + a.captureInfoJson() + ")"));
    }

    static void onScreenCaptureFailed(String reason) {
        MainActivity a = instanceRef != null ? instanceRef.get() : null;
        if (a != null) a.runOnUiThread(() -> a.js(
                "window.onScreenCaptureFail && window.onScreenCaptureFail("
                        + JSONObject.quote(reason) + ")"));
    }

    @Override protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        instanceRef = new WeakReference<>(this);
        root = new FrameLayout(this);
        web = new WebView(this);
        web.setBackgroundColor(0xFF0B0B12);
        web.setLayerType(View.LAYER_TYPE_HARDWARE, null);
        root.addView(web, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT));
        setContentView(root);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(true);              // bundled assets only (see class doc)
        s.setAllowFileAccessFromFileURLs(false);
        s.setAllowUniversalAccessFromFileURLs(false);
        s.setAllowContentAccess(true);           // picked-file (attach) preview
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        s.setSupportZoom(false);

        web.addJavascriptInterface(new Bridge(), "AndroidBridge");

        web.setWebViewClient(new WebViewClient() {
            @Override public void onPageStarted(WebView v, String url,
                                                android.graphics.Bitmap favicon) {
                currentUrl = url != null ? url : "";
            }

            @Override public void onPageFinished(WebView v, String url) {
                currentUrl = url != null ? url : "";
            }

            @Override public boolean shouldOverrideUrlLoading(
                    WebView v, WebResourceRequest req) {
                Uri u = req.getUrl();
                String url = u.toString();
                if (url.startsWith(ASSET_PREFIX)) return false;
                if (url.startsWith("http://") || url.startsWith("https://")
                        || url.startsWith("intent:") || url.startsWith("mailto:")
                        || url.startsWith("tel:")) {
                    try { startActivity(new Intent(Intent.ACTION_VIEW, u)); }
                    catch (Exception ignored) { }
                    return true;
                }
                // Any other scheme (file outside assets, content, data…)
                // never navigates the app WebView.
                return true;
            }

            @Override public WebResourceResponse shouldInterceptRequest(
                    WebView v, WebResourceRequest req) {
                Uri u = req.getUrl();
                if ("file".equals(u.getScheme())
                        && !u.toString().startsWith(ASSET_PREFIX)) {
                    return new WebResourceResponse("text/plain", "utf-8", 403,
                            "Forbidden", null,
                            new ByteArrayInputStream(new byte[0]));
                }
                return null;
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override public void onPermissionRequest(final PermissionRequest req) {
                runOnUiThread(() -> {
                    Uri origin = req.getOrigin();
                    boolean trustedOrigin = origin != null
                            && "file".equals(origin.getScheme());
                    if (!trustedOrigin) { req.deny(); return; }
                    ArrayList<String> grant = new ArrayList<>();
                    for (String r : req.getResources()) {
                        if (PermissionRequest.RESOURCE_VIDEO_CAPTURE.equals(r)
                                && checkSelfPermission(Manifest.permission.CAMERA)
                                        == PackageManager.PERMISSION_GRANTED) {
                            grant.add(r);
                        } else if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(r)
                                && checkSelfPermission(Manifest.permission.RECORD_AUDIO)
                                        == PackageManager.PERMISSION_GRANTED) {
                            grant.add(r);
                        }
                        // Anything else (MIDI, protected media…) is denied.
                    }
                    if (grant.isEmpty()) {
                        requestRuntimePerms();
                        req.deny();
                    } else {
                        req.grant(grant.toArray(new String[0]));
                    }
                });
            }

            @Override public boolean onShowFileChooser(WebView v,
                    ValueCallback<Uri[]> cb, FileChooserParams params) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = cb;
                Intent i = params.createIntent();
                try { startActivityForResult(i, REQ_FILE); return true; }
                catch (Exception e) { fileCallback = null; return false; }
            }
        });

        tts = new TextToSpeech(this, status -> {
            ttsReady = status == TextToSpeech.SUCCESS;
            if (ttsReady) {
                tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                    @Override public void onStart(String id) { }
                    @Override public void onDone(String id) { jsCallback(id, true); }
                    @Override public void onError(String id) { jsCallback(id, false); }
                });
            }
        });

        requestRuntimePerms();
        currentUrl = ASSET_PREFIX + "index.html";
        web.loadUrl(currentUrl);
        handleIntent(getIntent());
        maybeLock(true);
    }

    // ---------------- lifecycle: floating auto-show + relock ----------------

    @Override protected void onResume() {
        super.onResume();
        instanceRef = new WeakReference<>(this);
        // Toggle on but service killed/hidden while away: bring it back.
        ensureFloatingIfEnabled();
        if (backgroundedAt > 0
                && System.currentTimeMillis() - backgroundedAt > RELOCK_AFTER_MS) {
            unlocked = false;
        }
        maybeLock(false);
    }

    @Override protected void onStop() {
        backgroundedAt = System.currentTimeMillis();
        // Auto-show on minimize: re-send SHOW so a hidden/killed bubble
        // reliably appears over the home screen / other apps.
        ensureFloatingIfEnabled();
        super.onStop();
    }

    private void ensureFloatingIfEnabled() {
        SharedPreferences p = ZellaPrefs.get(this);
        if (!p.getBoolean(ZellaPrefs.FLOATING, false)) return;
        if (!Settings.canDrawOverlays(this)) return;
        startFloatingService();
    }

    private boolean startFloatingService() {
        try {
            Intent i = new Intent(this, FloatingService.class)
                    .setAction(FloatingService.ACTION_SHOW);
            if (Build.VERSION.SDK_INT >= 26) startForegroundService(i);
            else startService(i);
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    @Override protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        handleIntent(intent);
    }

    private void handleIntent(Intent intent) {
        if (intent == null) return;
        String screen = intent.getStringExtra("screen");
        if (screen != null && web != null) {
            js("window.show && show(" + JSONObject.quote(screen) + ")");
        }
        String action = intent.getStringExtra("action");
        if ("screen_capture".equals(action)) {
            // From the floating menu: ask consent, then minimize + capture.
            web.postDelayed(this::requestScreenCapture, 350);
        } else if ("screen_captured".equals(action)) {
            js("window.onScreenCapture && window.onScreenCapture("
                    + captureInfoJson() + ")");
        }
    }

    private void js(String code) {
        if (web != null) web.evaluateJavascript(code, null);
    }

    private boolean trustedPage() {
        return currentUrl != null && currentUrl.startsWith(ASSET_PREFIX);
    }

    // ---------------- fingerprint lock ----------------

    private int authenticators() {
        // BIOMETRIC_WEAK | DEVICE_CREDENTIAL in one prompt needs API 30+;
        // older devices get biometric + a "Use PIN" negative button that
        // opens the system device-credential screen.
        if (Build.VERSION.SDK_INT >= 30) {
            return BiometricManager.Authenticators.BIOMETRIC_WEAK
                    | BiometricManager.Authenticators.DEVICE_CREDENTIAL;
        }
        return BiometricManager.Authenticators.BIOMETRIC_WEAK;
    }

    /** "ok", "no_hardware", "not_enrolled", "unavailable", … */
    private String fingerprintStatus() {
        try {
            int r = BiometricManager.from(this).canAuthenticate(authenticators());
            switch (r) {
                case BiometricManager.BIOMETRIC_SUCCESS: return "ok";
                case BiometricManager.BIOMETRIC_ERROR_NO_HARDWARE:
                    return "no_hardware";
                case BiometricManager.BIOMETRIC_ERROR_NONE_ENROLLED:
                    return "not_enrolled";
                case BiometricManager.BIOMETRIC_ERROR_HW_UNAVAILABLE:
                    return "hw_unavailable";
                default: return "unavailable_" + r;
            }
        } catch (Exception e) {
            return "unavailable";
        }
    }

    private boolean lockEnabled() {
        return ZellaPrefs.get(this)
                .getBoolean(ZellaPrefs.FINGERPRINT_LOCK, false);
    }

    private void maybeLock(boolean coldStart) {
        if (!lockEnabled() || unlocked || promptShowing) return;
        if (!"ok".equals(fingerprintStatus())) {
            // Hardware/enrolment gone since enabling: never lock the user
            // out of their own app — disable and tell JS honestly.
            ZellaPrefs.get(this).edit()
                    .putBoolean(ZellaPrefs.FINGERPRINT_LOCK, false).apply();
            unlocked = true;
            hideLockView();
            js("window.onFingerprintFail && window.onFingerprintFail("
                    + JSONObject.quote("unavailable_lock_disabled") + ")");
            return;
        }
        showLockView();
        authenticate(false);
    }

    private void showLockView() {
        if (lockView != null) { lockView.setVisibility(View.VISIBLE); return; }
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setGravity(Gravity.CENTER);
        box.setPadding(dp(28), dp(28), dp(28), dp(28));
        box.setBackgroundColor(Color.parseColor("#140A12"));
        TextView t = new TextView(this);
        t.setText("ZELLA is locked");
        t.setTextColor(Color.parseColor("#FF7A9E"));
        t.setTextSize(26);
        t.setGravity(Gravity.CENTER);
        box.addView(t);
        TextView sub = new TextView(this);
        sub.setText("Use your fingerprint or device PIN to open ZELLA.");
        sub.setTextColor(Color.WHITE);
        sub.setGravity(Gravity.CENTER);
        sub.setPadding(0, dp(12), 0, dp(24));
        box.addView(sub);
        Button retry = new Button(this);
        retry.setText("Unlock");
        retry.setAllCaps(false);
        retry.setOnClickListener(v -> authenticate(false));
        box.addView(retry);
        lockView = box;
        root.addView(lockView, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT));
    }

    private void hideLockView() {
        if (lockView != null) lockView.setVisibility(View.GONE);
    }

    private int dp(int v) {
        return (int) (v * getResources().getDisplayMetrics().density);
    }

    /** @param forEnable true when confirming before turning the lock on. */
    private void authenticate(boolean forEnable) {
        if (promptShowing) return;
        if (!"ok".equals(fingerprintStatus())) {
            js("window.onFingerprintFail && window.onFingerprintFail("
                    + JSONObject.quote(fingerprintStatus()) + ")");
            return;
        }
        promptShowing = true;
        pendingEnableLock = forEnable;
        BiometricPrompt prompt = new BiometricPrompt(this,
                ContextCompat.getMainExecutor(this),
                new BiometricPrompt.AuthenticationCallback() {
                    @Override public void onAuthenticationSucceeded(
                            BiometricPrompt.AuthenticationResult result) {
                        promptShowing = false;
                        onAuthSuccess();
                    }

                    @Override public void onAuthenticationError(
                            int code, CharSequence msg) {
                        promptShowing = false;
                        if (code == BiometricPrompt.ERROR_NEGATIVE_BUTTON) {
                            promptDeviceCredential();
                            return;
                        }
                        // Cancelled / lockout / error: stay locked (lock
                        // screen has an Unlock button), tell JS.
                        js("window.onFingerprintFail && window.onFingerprintFail("
                                + JSONObject.quote("error_" + code) + ")");
                    }

                    @Override public void onAuthenticationFailed() {
                        // Single bad finger read; prompt stays open.
                        js("window.onFingerprintFail && window.onFingerprintFail("
                                + JSONObject.quote("not_recognized") + ")");
                    }
                });
        BiometricPrompt.PromptInfo.Builder b = new BiometricPrompt.PromptInfo.Builder()
                .setTitle("Unlock ZELLA")
                .setSubtitle("Fingerprint or device PIN")
                .setAllowedAuthenticators(authenticators());
        if (Build.VERSION.SDK_INT < 30) b.setNegativeButtonText("Use PIN");
        try {
            prompt.authenticate(b.build());
        } catch (Exception e) {
            promptShowing = false;
            js("window.onFingerprintFail && window.onFingerprintFail("
                    + JSONObject.quote("prompt_failed") + ")");
        }
    }

    private void promptDeviceCredential() {
        KeyguardManager km = (KeyguardManager) getSystemService(KEYGUARD_SERVICE);
        if (km == null || !km.isDeviceSecure()) {
            js("window.onFingerprintFail && window.onFingerprintFail("
                    + JSONObject.quote("no_device_credential") + ")");
            return;
        }
        Intent i = km.createConfirmDeviceCredentialIntent(
                "Unlock ZELLA", "Enter your device PIN, pattern or password");
        if (i != null) {
            try { startActivityForResult(i, REQ_DEVICE_CREDENTIAL); return; }
            catch (Exception ignored) { }
        }
        js("window.onFingerprintFail && window.onFingerprintFail("
                + JSONObject.quote("credential_unavailable") + ")");
    }

    private void onAuthSuccess() {
        unlocked = true;
        if (pendingEnableLock) {
            pendingEnableLock = false;
            ZellaPrefs.get(this).edit()
                    .putBoolean(ZellaPrefs.FINGERPRINT_LOCK, true).apply();
        }
        hideLockView();
        // JS uses this for the voice greeting.
        js("window.onFingerprintSuccess && window.onFingerprintSuccess()");
    }

    // ---------------- screen-share assist ----------------

    private void requestScreenCapture() {
        try {
            MediaProjectionManager mpm = (MediaProjectionManager)
                    getSystemService(Context.MEDIA_PROJECTION_SERVICE);
            startActivityForResult(mpm.createScreenCaptureIntent(), REQ_CAPTURE);
        } catch (Exception e) {
            js("window.onScreenCaptureFail && window.onScreenCaptureFail("
                    + JSONObject.quote("consent_unavailable") + ")");
        }
    }

    private String captureInfoJson() {
        long t = ZellaPrefs.get(this).getLong(ZellaPrefs.LAST_CAPTURE_TIME, 0);
        File f = new File(getFilesDir(), ScreenCaptureService.CAPTURE_FILE);
        JSONObject o = new JSONObject();
        try {
            o.put("hasImage", f.exists());
            o.put("time", t);
            o.put("offlineNote", "Offline mode: Zella saved this one frame "
                    + "for you to look at or share. She cannot truly see or "
                    + "read the screen without online AI.");
        } catch (Exception ignored) { }
        return o.toString();
    }

    // ---------------- misc ----------------

    private void requestRuntimePerms() {
        ArrayList<String> need = new ArrayList<>();
        String[] perms = {Manifest.permission.CAMERA,
                Manifest.permission.RECORD_AUDIO,
                Manifest.permission.POST_NOTIFICATIONS};
        for (String p : perms) {
            if (p.equals(Manifest.permission.POST_NOTIFICATIONS)
                    && Build.VERSION.SDK_INT < 33) continue;
            if (checkSelfPermission(p) != PackageManager.PERMISSION_GRANTED)
                need.add(p);
        }
        if (!need.isEmpty())
            requestPermissions(need.toArray(new String[0]), REQ_PERMS);
    }

    private void jsCallback(String id, boolean ok) {
        runOnUiThread(() -> js(
                "window.__zellaTtsDone && window.__zellaTtsDone("
                        + JSONObject.quote(id) + "," + ok + ")"));
    }

    private void recogEvent(String type, ArrayList<String> matches) {
        JSONArray arr = new JSONArray();
        if (matches != null) for (String m : matches) arr.put(m);
        final String code = "window.__zellaRecog && window.__zellaRecog("
                + JSONObject.quote(type) + "," + arr.toString() + ")";
        runOnUiThread(() -> js(code));
    }

    @Override protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (req == REQ_FILE && fileCallback != null) {
            Uri[] out = null;
            if (res == RESULT_OK && data != null && data.getData() != null)
                out = new Uri[]{data.getData()};
            fileCallback.onReceiveValue(out);
            fileCallback = null;
        } else if (req == REQ_CAPTURE) {
            if (res == RESULT_OK && data != null) {
                Intent svc = new Intent(this, ScreenCaptureService.class);
                svc.putExtra(ScreenCaptureService.EXTRA_RESULT_CODE, res);
                svc.putExtra(ScreenCaptureService.EXTRA_RESULT_DATA, data);
                try {
                    if (Build.VERSION.SDK_INT >= 26) startForegroundService(svc);
                    else startService(svc);
                    // Step aside so the frame shows what was behind ZELLA.
                    moveTaskToBack(true);
                } catch (Exception e) {
                    js("window.onScreenCaptureFail && window.onScreenCaptureFail("
                            + JSONObject.quote("service_blocked") + ")");
                }
            } else {
                js("window.onScreenCaptureFail && window.onScreenCaptureFail("
                        + JSONObject.quote("consent_denied") + ")");
            }
        } else if (req == REQ_DEVICE_CREDENTIAL) {
            if (res == RESULT_OK) onAuthSuccess();
            else js("window.onFingerprintFail && window.onFingerprintFail("
                    + JSONObject.quote("credential_cancelled") + ")");
        }
    }

    @Override public void onBackPressed() {
        if (lockView != null && lockView.getVisibility() == View.VISIBLE) {
            moveTaskToBack(true);
            return;
        }
        if (web != null && web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    @Override protected void onDestroy() {
        if (tts != null) { tts.stop(); tts.shutdown(); }
        if (recognizer != null) recognizer.destroy();
        if (web != null) web.destroy();
        super.onDestroy();
    }

    // ================= JS bridge (asset pages only) =================

    public class Bridge {
        @JavascriptInterface public boolean isAndroid() { return trustedPage(); }

        @JavascriptInterface public String appVersion() {
            if (!trustedPage()) return "";
            try {
                return getPackageManager()
                        .getPackageInfo(getPackageName(), 0).versionName;
            } catch (Exception e) { return ""; }
        }

        @JavascriptInterface public void openWebsite() {
            if (!trustedPage()) return;
            runOnUiThread(() -> {
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW,
                            Uri.parse("https://its-me-aabith.github.io/zella-malayali-ai-friend/")));
                } catch (Exception ignored) { }
            });
        }

        /** Returns false immediately if TTS/language unavailable or muted. */
        @JavascriptInterface public boolean speak(String text, String langTag,
                                                   double pitch, double rate,
                                                   String id) {
            if (!trustedPage()) return false;
            if (ZellaPrefs.get(MainActivity.this)
                    .getBoolean(ZellaPrefs.MUTED, false)) return false;
            if (!ttsReady || text == null || text.isEmpty()) return false;
            Locale loc = Locale.forLanguageTag(langTag == null ? "ml-IN" : langTag);
            int r = tts.setLanguage(loc);
            if (r == TextToSpeech.LANG_MISSING_DATA
                    || r == TextToSpeech.LANG_NOT_SUPPORTED) return false;
            tts.setPitch((float) pitch);
            tts.setSpeechRate((float) rate);
            return tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, id)
                    == TextToSpeech.SUCCESS;
        }

        @JavascriptInterface public void stopSpeak() {
            if (trustedPage() && ttsReady) tts.stop();
        }

        @JavascriptInterface public boolean recognitionAvailable() {
            return trustedPage()
                    && SpeechRecognizer.isRecognitionAvailable(MainActivity.this);
        }

        @JavascriptInterface public void startRecognition(final String langTag) {
            if (!trustedPage()) return;
            runOnUiThread(() -> {
                if (!SpeechRecognizer.isRecognitionAvailable(MainActivity.this)) {
                    recogEvent("error", null);
                    return;
                }
                if (recognizer != null) { recognizer.destroy(); recognizer = null; }
                recognizer = SpeechRecognizer.createSpeechRecognizer(MainActivity.this);
                recognizer.setRecognitionListener(new RecognitionListener() {
                    @Override public void onResults(Bundle b) {
                        recogEvent("result", b.getStringArrayList(
                                SpeechRecognizer.RESULTS_RECOGNITION));
                    }
                    @Override public void onPartialResults(Bundle b) {
                        recogEvent("partial", b.getStringArrayList(
                                SpeechRecognizer.RESULTS_RECOGNITION));
                    }
                    @Override public void onError(int e) { recogEvent("error", null); }
                    @Override public void onEndOfSpeech() { recogEvent("end", null); }
                    @Override public void onReadyForSpeech(Bundle b) { }
                    @Override public void onBeginningOfSpeech() { }
                    @Override public void onRmsChanged(float v) { }
                    @Override public void onBufferReceived(byte[] b) { }
                    @Override public void onEvent(int t, Bundle b) { }
                });
                Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
                i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL,
                        RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
                i.putExtra(RecognizerIntent.EXTRA_LANGUAGE,
                        langTag == null ? "ml-IN" : langTag);
                i.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
                i.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 5);
                try { recognizer.startListening(i); }
                catch (Exception e) { recogEvent("error", null); }
            });
        }

        @JavascriptInterface public void stopRecognition() {
            if (!trustedPage()) return;
            runOnUiThread(() -> {
                if (recognizer != null) recognizer.stopListening();
            });
        }


        /* ---- app controls (open other apps; never auto-send anything) ---- */

        /** Open YouTube search in the YouTube app, else the browser.
         *  Returns "app", "browser" or "error". */
        @JavascriptInterface public String openYouTubeSearch(String query) {
            if (!trustedPage() || query == null || query.trim().isEmpty())
                return "error";
            String q = query.trim();
            try {
                Intent i = new Intent(Intent.ACTION_SEARCH);
                i.setPackage("com.google.android.youtube");
                i.putExtra("query", q);
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(i);
                return "app";
            } catch (Exception e) {
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(
                            "https://www.youtube.com/results?search_query="
                                    + Uri.encode(q))));
                    return "browser";
                } catch (Exception e2) {
                    return "error";
                }
            }
        }

        /** Open a WhatsApp chat with the message pre-filled. The user
         *  always taps Send themselves — ZELLA never auto-sends.
         *  number may be "" to let the user pick the chat.
         *  Returns "app", "browser" or "error". */
        @JavascriptInterface public String openWhatsApp(String number,
                                                         String text) {
            if (!trustedPage()) return "error";
            String digits = number == null ? "" : number.replaceAll("[^0-9]", "");
            String msg = text == null ? "" : text;
            String url = digits.isEmpty()
                    ? "https://api.whatsapp.com/send?text=" + Uri.encode(msg)
                    : "https://wa.me/" + digits + "?text=" + Uri.encode(msg);
            try {
                Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
                i.setPackage("com.whatsapp");
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(i);
                return "app";
            } catch (Exception e) {
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
                    return "browser";
                } catch (Exception e2) {
                    return "error";
                }
            }
        }

        /** Open an installed app by friendly name ("whatsapp", "youtube",
         *  "instagram", "telegram", "spotify", "chrome", "gmail", "maps",
         *  "camera", "settings") or by package name.
         *  Returns "opened", "not_installed" or "error". */
        @JavascriptInterface public String openApp(String packageOrName) {
            if (!trustedPage() || packageOrName == null) return "error";
            String key = packageOrName.trim().toLowerCase(Locale.ROOT);
            String pkg;
            switch (key) {
                case "whatsapp": pkg = "com.whatsapp"; break;
                case "youtube": pkg = "com.google.android.youtube"; break;
                case "instagram": pkg = "com.instagram.android"; break;
                case "telegram": pkg = "org.telegram.messenger"; break;
                case "spotify": pkg = "com.spotify.music"; break;
                case "chrome": pkg = "com.android.chrome"; break;
                case "gmail": pkg = "com.google.android.gm"; break;
                case "maps": pkg = "com.google.android.apps.maps"; break;
                case "camera": pkg = null; break;
                case "settings": pkg = null; break;
                default:
                    pkg = key.matches("[a-z][a-z0-9_]*(\\.[a-z][a-z0-9_]*)+")
                            ? key : null;
                    if (pkg == null) return "error";
            }
            try {
                Intent i;
                if ("camera".equals(key)) {
                    i = new Intent(android.provider.MediaStore.ACTION_IMAGE_CAPTURE);
                } else if ("settings".equals(key)) {
                    i = new Intent(Settings.ACTION_SETTINGS);
                } else {
                    i = getPackageManager().getLaunchIntentForPackage(pkg);
                    if (i == null) return "not_installed";
                }
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(i);
                return "opened";
            } catch (Exception e) {
                return "not_installed";
            }
        }

        /* ---- mute (shared with floating menu) ---- */
        @JavascriptInterface public boolean isMuted() {
            return trustedPage() && ZellaPrefs.get(MainActivity.this)
                    .getBoolean(ZellaPrefs.MUTED, false);
        }

        @JavascriptInterface public void setMuted(boolean muted) {
            if (!trustedPage()) return;
            ZellaPrefs.get(MainActivity.this).edit()
                    .putBoolean(ZellaPrefs.MUTED, muted).apply();
            if (muted && ttsReady) tts.stop();
        }

        /* ---- floating avatar overlay ---- */
        @JavascriptInterface public boolean overlayGranted() {
            return trustedPage() && Settings.canDrawOverlays(MainActivity.this);
        }

        @JavascriptInterface public void requestOverlay() {
            if (!trustedPage()) return;
            runOnUiThread(() -> {
                try {
                    startActivity(new Intent(
                            Settings.ACTION_MANAGE_OVERLAY_PERMISSION,
                            Uri.parse("package:" + getPackageName())));
                } catch (Exception ignored) { }
            });
        }

        @JavascriptInterface public boolean startFloating() {
            if (!trustedPage()) return false;
            if (!Settings.canDrawOverlays(MainActivity.this)) return false;
            boolean ok = startFloatingService();
            if (ok) {
                ZellaPrefs.get(MainActivity.this).edit()
                        .putBoolean(ZellaPrefs.FLOATING, true).apply();
                runOnUiThread(() -> js(
                        "window.onFloatingChanged && window.onFloatingChanged(true)"));
            }
            return ok;
        }

        @JavascriptInterface public void stopFloating() {
            if (!trustedPage()) return;
            ZellaPrefs.get(MainActivity.this).edit()
                    .putBoolean(ZellaPrefs.FLOATING, false).apply();
            stopService(new Intent(MainActivity.this, FloatingService.class));
            runOnUiThread(() -> js(
                    "window.onFloatingChanged && window.onFloatingChanged(false)"));
        }

        /** Desired toggle state (what Settings should show). */
        @JavascriptInterface public boolean floatingOn() {
            return trustedPage() && ZellaPrefs.get(MainActivity.this)
                    .getBoolean(ZellaPrefs.FLOATING, false);
        }

        /** Actual live state: service running and bubble visible. */
        @JavascriptInterface public boolean floatingRunning() {
            return trustedPage()
                    && FloatingService.running && FloatingService.bubbleVisible;
        }

        /* ---- fingerprint lock ---- */
        @JavascriptInterface public String fingerprintAvailable() {
            return trustedPage() ? fingerprintStatus() : "unavailable";
        }

        @JavascriptInterface public boolean fingerprintLockOn() {
            return trustedPage() && lockEnabled();
        }

        /** Enabling requires one successful authentication first; the
         *  result arrives via onFingerprintSuccess / onFingerprintFail.
         *  Returns false immediately if unavailable (no hardware /
         *  nothing enrolled) so JS can explain instead of locking. */
        @JavascriptInterface public boolean setFingerprintLock(boolean on) {
            if (!trustedPage()) return false;
            if (!on) {
                ZellaPrefs.get(MainActivity.this).edit()
                        .putBoolean(ZellaPrefs.FINGERPRINT_LOCK, false).apply();
                unlocked = true;
                runOnUiThread(MainActivity.this::hideLockView);
                return true;
            }
            if (!"ok".equals(fingerprintStatus())) return false;
            runOnUiThread(() -> authenticate(true));
            return true;
        }

        @JavascriptInterface public void authenticateFingerprint() {
            if (!trustedPage()) return;
            runOnUiThread(() -> authenticate(false));
        }

        /* ---- screen-share assist ---- */
        @JavascriptInterface public void requestScreenCapture() {
            if (!trustedPage()) return;
            runOnUiThread(MainActivity.this::requestScreenCapture);
        }

        /** JSON string: {hasImage, time, offlineNote}. */
        @JavascriptInterface public String getScreenCaptureInfo() {
            return trustedPage() ? captureInfoJson() : "{}";
        }

        /** data:image/jpeg;base64,… of the last captured frame, or "". */
        @JavascriptInterface public String getScreenCaptureDataUrl() {
            if (!trustedPage()) return "";
            File f = new File(getFilesDir(), ScreenCaptureService.CAPTURE_FILE);
            if (!f.exists()) return "";
            try (FileInputStream in = new FileInputStream(f)) {
                byte[] bytes = new byte[(int) f.length()];
                int off = 0, n;
                while (off < bytes.length
                        && (n = in.read(bytes, off, bytes.length - off)) > 0) {
                    off += n;
                }
                return "data:image/jpeg;base64,"
                        + Base64.encodeToString(bytes, Base64.NO_WRAP);
            } catch (Exception e) {
                return "";
            }
        }

        @JavascriptInterface public void clearScreenCapture() {
            if (!trustedPage()) return;
            try {
                new File(getFilesDir(), ScreenCaptureService.CAPTURE_FILE).delete();
            } catch (Exception ignored) { }
            ZellaPrefs.get(MainActivity.this).edit()
                    .putLong(ZellaPrefs.LAST_CAPTURE_TIME, 0).apply();
        }

        /* ---- wake-up alarm ---- */
        /** Returns "exact", "alarm_clock_fallback" or "error". */
        @JavascriptInterface public String setWakeAlarm(int hour, int min,
                                                         String lang) {
            if (!trustedPage()) return AlarmScheduler.STATUS_ERROR;
            if (hour < 0 || hour > 23 || min < 0 || min > 59)
                return AlarmScheduler.STATUS_ERROR;
            return AlarmScheduler.scheduleDaily(
                    MainActivity.this, hour, min, lang);
        }

        @JavascriptInterface public void cancelWakeAlarm() {
            if (trustedPage()) AlarmScheduler.cancel(MainActivity.this);
        }

        /** JSON string: {enabled, hour, min, lang, nextTrigger,
         *  exactAlarmGranted}. */
        @JavascriptInterface public String wakeAlarmInfo() {
            if (!trustedPage()) return "{}";
            SharedPreferences p = ZellaPrefs.get(MainActivity.this);
            JSONObject o = new JSONObject();
            try {
                o.put("enabled", p.getBoolean(ZellaPrefs.WAKE_ENABLED, false));
                o.put("hour", p.getInt(ZellaPrefs.WAKE_HOUR, 7));
                o.put("min", p.getInt(ZellaPrefs.WAKE_MIN, 0));
                o.put("lang", p.getString(ZellaPrefs.WAKE_LANG, "manglish"));
                o.put("nextTrigger", p.getLong(ZellaPrefs.WAKE_NEXT, 0));
                o.put("exactAlarmGranted",
                        AlarmScheduler.canScheduleExact(MainActivity.this));
            } catch (Exception ignored) { }
            return o.toString();
        }

        @JavascriptInterface public boolean exactAlarmGranted() {
            return trustedPage()
                    && AlarmScheduler.canScheduleExact(MainActivity.this);
        }

        @JavascriptInterface public void requestExactAlarmPermission() {
            if (!trustedPage()) return;
            if (Build.VERSION.SDK_INT < 31) return;
            runOnUiThread(() -> {
                try {
                    startActivity(new Intent(
                            Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM,
                            Uri.parse("package:" + getPackageName())));
                } catch (Exception ignored) { }
            });
        }
    }
}
