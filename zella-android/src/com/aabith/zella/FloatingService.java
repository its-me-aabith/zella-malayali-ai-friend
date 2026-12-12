package com.aabith.zella;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Color;
import android.graphics.PixelFormat;
import android.graphics.drawable.GradientDrawable;
import android.os.Build;
import android.os.IBinder;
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
 *  Tap = open ZELLA. Long-press = controls (Open / Talk / Hide / Close).
 *  Screen-share assist is NOT in this version and is not faked here. */
public class FloatingService extends Service {
    private WindowManager wm;
    private ImageView bubble;
    private LinearLayout menu;
    private WindowManager.LayoutParams params;
    private boolean muted = false;

    @Override public IBinder onBind(Intent i) { return null; }

    @Override public void onCreate() {
        super.onCreate();
        startForeground(7, buildNotification());
        if (!Settings.canDrawOverlays(this)) { stopSelf(); return; }
        wm = (WindowManager) getSystemService(WINDOW_SERVICE);

        bubble = new ImageView(this);
        try (InputStream in = getAssets().open("static/zella-avatar.jpg")) {
            Bitmap bmp = BitmapFactory.decodeStream(in);
            int s = Math.min(bmp.getWidth(), bmp.getHeight());
            Bitmap sq = Bitmap.createBitmap(bmp, (bmp.getWidth() - s) / 2,
                    (bmp.getHeight() - s) / 2, s, s);
            bubble.setImageBitmap(sq);
        } catch (Exception ignored) { }
        bubble.setScaleType(ImageView.ScaleType.CENTER_CROP);
        GradientDrawable ring = new GradientDrawable();
        ring.setShape(GradientDrawable.OVAL);
        ring.setStroke(dp(3), Color.parseColor("#FF7A9E"));
        ring.setColor(Color.parseColor("#1E1E1E"));
        bubble.setBackground(ring);
        bubble.setClipToOutline(true);
        bubble.setContentDescription("ZELLA");

        int size = dp(64);
        params = new WindowManager.LayoutParams(size, size,
                WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
                WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE,
                PixelFormat.TRANSLUCENT);
        params.gravity = Gravity.TOP | Gravity.START;
        params.x = dp(16);
        params.y = dp(220);

        bubble.setOnTouchListener(new View.OnTouchListener() {
            private int startX, startY;
            private float touchX, touchY;
            private long downAt;
            private boolean moved;
            @Override public boolean onTouch(View v, MotionEvent e) {
                switch (e.getAction()) {
                    case MotionEvent.ACTION_DOWN:
                        startX = params.x; startY = params.y;
                        touchX = e.getRawX(); touchY = e.getRawY();
                        downAt = System.currentTimeMillis(); moved = false;
                        return true;
                    case MotionEvent.ACTION_MOVE:
                        int dx = (int) (e.getRawX() - touchX);
                        int dy = (int) (e.getRawY() - touchY);
                        if (Math.abs(dx) > dp(8) || Math.abs(dy) > dp(8)) moved = true;
                        params.x = startX + dx; params.y = startY + dy;
                        wm.updateViewLayout(bubble, params);
                        return true;
                    case MotionEvent.ACTION_UP:
                        long dt = System.currentTimeMillis() - downAt;
                        if (!moved && dt >= 500) showMenu();
                        else if (!moved) openApp(null);
                        return true;
                }
                return false;
            }
        });
        wm.addView(bubble, params);
    }

    private int dp(int v) {
        return (int) (v * getResources().getDisplayMetrics().density);
    }

    private void openApp(String screen) {
        hideMenu();
        Intent i = new Intent(this, MainActivity.class);
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        if (screen != null) i.putExtra("screen", screen);
        startActivity(i);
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

        addBtn("Open ZELLA", v -> openApp(null));
        addBtn("Talk", v -> openApp("voice"));
        addBtn(muted ? "Unmute" : "Mute", v -> {
            muted = !muted;
            bubble.setAlpha(muted ? 0.45f : 1f);
            hideMenu();
        });
        addBtn("Hide", v -> { bubble.setVisibility(View.GONE); hideMenu(); });
        addBtn("Close floating", v -> stopSelf());

        WindowManager.LayoutParams mp = new WindowManager.LayoutParams(
                dp(200), WindowManager.LayoutParams.WRAP_CONTENT,
                WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
                WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE,
                PixelFormat.TRANSLUCENT);
        mp.gravity = Gravity.TOP | Gravity.START;
        mp.x = Math.max(0, params.x);
        mp.y = params.y + dp(72);
        wm.addView(menu, mp);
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
        NotificationManager nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
        if (Build.VERSION.SDK_INT >= 26 && nm != null) {
            nm.createNotificationChannel(new NotificationChannel(
                    ch, "ZELLA floating avatar", NotificationManager.IMPORTANCE_LOW));
        }
        Intent open = new Intent(this, MainActivity.class);
        PendingIntent pi = PendingIntent.getActivity(this, 0, open,
                PendingIntent.FLAG_IMMUTABLE);
        Notification.Builder b = Build.VERSION.SDK_INT >= 26
                ? new Notification.Builder(this, ch)
                : new Notification.Builder(this);
        return b.setContentTitle("ZELLA floating avatar")
                .setContentText("Tap the avatar to open ZELLA. Long-press for controls.")
                .setSmallIcon(android.R.drawable.ic_dialog_info)
                .setContentIntent(pi)
                .setOngoing(true)
                .build();
    }

    @Override public void onDestroy() {
        hideMenu();
        if (bubble != null && wm != null) {
            try { wm.removeView(bubble); } catch (Exception ignored) { }
        }
        super.onDestroy();
    }
}
