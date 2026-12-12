package com.aabith.zella;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.provider.Settings;

/** After reboot: re-arm the wake alarm (alarms do not survive reboot)
 *  and bring the floating avatar back if its toggle was on.
 *  BOOT_COMPLETED is one of the exemptions that may start a foreground
 *  service from the background. Created by Aabith. */
public class BootReceiver extends BroadcastReceiver {
    @Override public void onReceive(Context c, Intent intent) {
        if (intent == null
                || !Intent.ACTION_BOOT_COMPLETED.equals(intent.getAction())) return;
        try { AlarmScheduler.rescheduleFromPrefs(c); } catch (Exception ignored) { }
        try {
            boolean floating = ZellaPrefs.get(c)
                    .getBoolean(ZellaPrefs.FLOATING, false);
            if (floating && Settings.canDrawOverlays(c)) {
                Intent i = new Intent(c, FloatingService.class)
                        .setAction(FloatingService.ACTION_SHOW);
                if (Build.VERSION.SDK_INT >= 26) c.startForegroundService(i);
                else c.startService(i);
            }
        } catch (Exception ignored) { }
    }
}
