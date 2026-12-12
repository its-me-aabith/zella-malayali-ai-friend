package com.aabith.zella;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ServiceInfo;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Color;
import android.graphics.PixelFormat;
import android.graphics.drawable.GradientDrawable;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.provider.Settings;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.View;
import android.view.WindowManager;
import android.widget.Button;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;

import java.io.InputStream;

/** Floating ZELLA avatar over home screen / other apps. Created by Aabith.
 *  Tap = open ZELLA. Drag = move (position remembered).
 *  Long-press = menu: Open / Talk / Screen assist / Mute / Hide / Close.
 *
 *  v1.1.0 fix notes (why it "had permission but never showed"):
 *  - The bubble was created only in onCreate(). If the service was already
 *    running (e.g. after Hide, which set the bubble GONE forever) pressing
 *    Turn On again delivered onStartCommand to the live service and did
 *    nothing. Every start now goes through onStartCommand -> ensureBubble(),
 *    which creates, re-attaches and un-hides the bubble.
 *  - Nothing re-showed the bubble when the app was minimized or the service
 *    was killed; MainActivity.onStop now re-sends ACTION_SHOW when the
 *    Settings toggle is on, and the service is START_STICKY.
 *  - FGS type was dataSync (time-limited, wrong purpose); now specialUse
 *    with the required subtype property, passed to startForeground() too.
 *  - Hide is temporary (until next minimize / toggle); only Close turns
 *    the Settings toggle off. */
public class FloatingService extends Service {
    static final String ACTION_SHOW = "com.aabith.zella.FLOAT_SHOW";
    static final String ACTION_HIDE = "com.aabith.zella.FLOAT_HIDE";
    static final String ACTION_CLOSE = "com.aabith.zella.FLOAT_CLOSE";

    /** Live state for the JS bridge (floatingRunning()). */
    static volatile boolean running = false;
    static volatile boolean bubbleVisible = false;

    private static final int NOTIF_ID = 7;
    private WindowManager wm;
    private ImageView bubble;
    private LinearLayout menu;
    private WindowManager.LayoutParams params;
    private boolean attached = false;
    private final Handler handler = new Handler(Looper.getMainLooper());

    @Override public IBinder onBind(Intent i) { return null; }

    @Override public void onCreate() {
        super.onCreate();
        wm = (WindowManager) getSystemService(WINDOW_SERVICE);
    }

    @Override public int onStartCommand(Intent intent, int flags, int startId) {
        String action = intent != null ? intent.getAction() : null;
        if (ACTION_CLOSE.equals(action)) {
            ZellaPrefs.get(this).edit().putBoolean(ZellaPrefs.FLOATING, false).apply();
            stopSelf();
            return START_NOT_STICKY;
        }
        // Must call startForeground promptly after startForegroundService(),
        // on every start, before doing anything that could throw.
        try {
            if (Build.VERSION.SDK_INT >= 34) {
                startForeground(NOTIF_ID, buildNotification(),
                        ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE);
            } else if (Build.VERSION.SDK_INT >= 29) {
                startForeground(NOTIF_ID, buildNotification(), 0);
            } else {
                startForeground(NOTIF_ID, buildNotification());
            }
        } catch (Exception e) {
            stopSelf();
            return START_NOT_STICKY;
        }
        if (!Settings.canDrawOverlays(this)) {
            // Permission revoked: stop, but keep the toggle pref so granting
            // permission and returning to the app brings the bubble back.
            stopSelf();
            return START_NOT_STICKY;
        }
        running = true;
        if (ACTION_HIDE.equals(action)) {
            hideBubble();
        } else {
            ensureBubble();
        }
        return START_STICKY;
    }

    /** Create / re-attach / un-hide the bubble. Safe to call repeatedly. */
    private void ensureBubble() {
        try {
            if (bubble == null) createBubble();
            if (!attached) {
                wm.addView(bubble, params);
                attached = true;
            }
            bubble.setVisibility(View.VISIBLE);
            bubble.setAlpha(isMuted() ? 0.45f : 1f);
            bubbleVisible = true;
        } catch (Exception e) {
            // Window token / permission race: drop state so the next
            // ACTION_SHOW (minimize or toggle) retries from scratch.
            attached = false;
            bubbleVisible = false;
        }
    }

    private void hideBubble() {
        hideMenu();
        if (bubble != null) bubble.setVisibility(View.GONE);
        bubbleVisible = false;
    }

    private boolean isMuted() {
        return ZellaPrefs.get(this).getBoolean(ZellaPrefs.MUTED, false);
    }

    private void createBubble() {
        bubble = new ImageView(this);
        try (InputStream in = getAssets().open("static/zella-avatar.jpg")) {
            Bitmap bmp = BitmapFactory.decodeStream(in);
            if (bmp != null) {
                int s = Math.min(bmp.getWidth(), bmp.getHeight());
                Bitmap sq = Bitmap.createBitmap(bmp, (bmp.getWidth() - s) / 2,
                        (bmp.getHeight() - s) / 2, s, s);
                bubble.setImageBitmap(sq);
            }
        } catch (Exception ignored) { }
        bubble.setScaleType(ImageView.ScaleType.CENTER_CROP);
        GradientDrawable ring = new GradientDrawable();
        ring.setShape(GradientDrawable.OVAL);
        ring.setStroke(dp(3), Color.parseColor("#FF7A9E"));
        ring.setColor(Color.parseColor("#1E1E1E"));
        bubble.setBackground(ring);
        bubble.setClipToOutline(true);
        bubble.setContentDescription("ZELLA floating avatar. Tap to open, long-press for controls.");

        SharedPreferences p = ZellaPrefs.get(this);
        int size = dp(64);
        params = new WindowManager.LayoutParams(size, size,
                WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
                WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE
                        | WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN,
                PixelFormat.TRANSLUCENT);
        params.gravity = Gravity.TOP | Gravity.START;
        params.x = p.getInt(ZellaPrefs.BUBBLE_X, dp(16));
        params.y = p.getInt(ZellaPrefs.BUBBLE_Y, dp(220));

        bubble.setOnTouchListener(new View.OnTouchListener() {
            private int startX, startY;
            private float touchX, touchY;
            private boolean moved;
            private boolean longPressed;
            private final Runnable longPress = () -> {
                longPressed = true;
                bubble.performHapticFeedback(
                        android.view.HapticFeedbackConstants.LONG_PRESS);
                showMenu();
            };

            @Override public boolean onTouch(View v, MotionEvent e) {
                switch (e.getActionMasked()) {
                    case MotionEvent.ACTION_DOWN:
                        startX = params.x; startY = params.y;
                        touchX = e.getRawX(); touchY = e.getRawY();
                        moved = false; longPressed = false;
                        handler.postDelayed(longPress, 500);
                        return true;
                    case MotionEvent.ACTION_MOVE:
                        int dx = (int) (e.getRawX() - touchX);
                        int dy = (int) (e.getRawY() - touchY);
                        if (Math.abs(dx) > dp(8) || Math.abs(dy) > dp(8)) {
                            moved = true;
                            handler.removeCallbacks(longPress);
                        }
                        if (moved) {
                            params.x = startX + dx;
                            params.y = startY + dy;
                            try { wm.updateViewLayout(bubble, params); }
                            catch (Exception ignored) { }
                        }
                        return true;
                    case MotionEvent.ACTION_UP:
                    case MotionEvent.ACTION_CANCEL:
                        handler.removeCallbacks(longPress);
                        if (moved) {
                            ZellaPrefs.get(FloatingService.this).edit()
                                    .putInt(ZellaPrefs.BUBBLE_X, params.x)
                                    .putInt(ZellaPrefs.BUBBLE_Y, params.y)
                                    .apply();
                        } else if (!longPressed
                                && e.getActionMasked() == MotionEvent.ACTION_UP) {
                            openApp(null, null);
                        }
                        return true;
                }
                return false;
            }
        });
    }

    private int dp(int v) {
        return (int) (v * getResources().getDisplayMetrics().density);
    }

    private void openApp(String screen, String action) {
        hideMenu();
        Intent i = new Intent(this, MainActivity.class);
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK
                | Intent.FLAG_ACTIVITY_SINGLE_TOP
                | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        if (screen != null) i.putExtra("screen", screen);
        if (action != null) i.putExtra("action", action);
        try { startActivity(i); } catch (Exception ignored) { }
    }

    private void showMenu() {
        hideMenu();
        menu = new LinearLayout(this);
        menu.setOrientation(LinearLayout.VERTICAL);
        menu.setPadding(dp(12), dp(12), dp(12), dp(12));
        GradientDrawable bg = new GradientDrawable();
        bg.setColor(Color.parseColor("#F21E1E1E"));
        bg.setCornerRadius(dp(16));
        bg.setStroke(dp(1), Color.parseColor("#FF7A9E"));
        menu.setBackground(bg);

        TextView title = new TextView(this);
        title.setText("ZELLA");
        title.setTextColor(Color.WHITE);
        title.setTextSize(16);
        menu.addView(title);

        addBtn("Open ZELLA", v -> openApp(null, null));
        addBtn("Talk", v -> openApp("voice", null));
        addBtn("Screen assist", v -> openApp(null, "screen_capture"));
        addBtn(isMuted() ? "Unmute" : "Mute", v -> {
            boolean m = !isMuted();
            ZellaPrefs.get(this).edit().putBoolean(ZellaPrefs.MUTED, m).apply();
            if (bubble != null) bubble.setAlpha(m ? 0.45f : 1f);
            hideMenu();
        });
        addBtn("Hide (till next minimize)", v -> hideBubble());
        addBtn("Close floating", v -> {
            ZellaPrefs.get(this).edit()
                    .putBoolean(ZellaPrefs.FLOATING, false).apply();
            stopSelf();
        });

        WindowManager.LayoutParams mp = new WindowManager.LayoutParams(
                dp(220), WindowManager.LayoutParams.WRAP_CONTENT,
                WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
                WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE,
                PixelFormat.TRANSLUCENT);
        mp.gravity = Gravity.TOP | Gravity.START;
        int screenW = getResources().getDisplayMetrics().widthPixels;
        mp.x = Math.max(0, Math.min(params.x, screenW - dp(228)));
        mp.y = params.y + dp(72);
        try { wm.addView(menu, mp); } catch (Exception ignored) { menu = null; }
    }

    private void addBtn(String label, View.OnClickListener l) {
        Button b = new Button(this);
        b.setText(label);
        b.setAllCaps(false);
        b.setOnClickListener(l);
        menu.addView(b);
    }

    private void hideMenu() {
        if (menu != null && wm != null) {
            try { wm.removeView(menu); } catch (Exception ignored) { }
            menu = null;
        }
    }

    private Notification buildNotification() {
        String ch = "zella_floating";
        NotificationManager nm =
                (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
        if (Build.VERSION.SDK_INT >= 26 && nm != null) {
            nm.createNotificationChannel(new NotificationChannel(
                    ch, "ZELLA floating avatar", NotificationManager.IMPORTANCE_LOW));
        }
        Intent open = new Intent(this, MainActivity.class);
        open.addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent openPi = PendingIntent.getActivity(this, 0, open,
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        PendingIntent hidePi = servicePi(ACTION_HIDE, 1);
        PendingIntent closePi = servicePi(ACTION_CLOSE, 2);
        Notification.Builder b = Build.VERSION.SDK_INT >= 26
                ? new Notification.Builder(this, ch)
                : new Notification.Builder(this);
        return b.setContentTitle("ZELLA floating avatar")
                .setContentText("Tap the avatar to open ZELLA. Long-press for controls.")
                .setSmallIcon(android.R.drawable.ic_dialog_info)
                .setContentIntent(openPi)
                .setOngoing(true)
                .addAction(0, "Hide", hidePi)
                .addAction(0, "Close", closePi)
                .build();
    }

    private PendingIntent servicePi(String action, int req) {
        Intent i = new Intent(this, FloatingService.class).setAction(action);
        return PendingIntent.getService(this, req, i,
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    @Override public void onDestroy() {
        running = false;
        bubbleVisible = false;
        handler.removeCallbacksAndMessages(null);
        hideMenu();
        if (bubble != null && wm != null && attached) {
            try { wm.removeView(bubble); } catch (Exception ignored) { }
        }
        attached = false;
        super.onDestroy();
    }
}
