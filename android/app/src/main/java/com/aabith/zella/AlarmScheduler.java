package com.aabith.zella;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.os.Build;

import java.util.Calendar;

/** Wake-up alarm scheduling. Created by Aabith.
 *  Uses an exact alarm when the user has granted SCHEDULE_EXACT_ALARM;
 *  otherwise falls back to setAlarmClock(), which needs no permission and
 *  still wakes the device (it shows the system alarm-clock icon). The
 *  returned status string tells JS which path was taken — never faked. */
final class AlarmScheduler {
    static final String STATUS_EXACT = "exact";
    static final String STATUS_ALARM_CLOCK = "alarm_clock_fallback";
    static final String STATUS_ERROR = "error";

    private AlarmScheduler() { }

    static boolean canScheduleExact(Context c) {
        if (Build.VERSION.SDK_INT < 31) return true;
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        return am != null && am.canScheduleExactAlarms();
    }

    /** Schedule the next occurrence of hour:min (today if still ahead). */
    static String scheduleDaily(Context c, int hour, int min, String lang) {
        Calendar cal = Calendar.getInstance();
        cal.set(Calendar.HOUR_OF_DAY, hour);
        cal.set(Calendar.MINUTE, min);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        if (cal.getTimeInMillis() <= System.currentTimeMillis()) {
            cal.add(Calendar.DAY_OF_YEAR, 1);
        }
        ZellaPrefs.get(c).edit()
                .putBoolean(ZellaPrefs.WAKE_ENABLED, true)
                .putInt(ZellaPrefs.WAKE_HOUR, hour)
                .putInt(ZellaPrefs.WAKE_MIN, min)
                .putString(ZellaPrefs.WAKE_LANG, lang != null ? lang : "manglish")
                .putLong(ZellaPrefs.WAKE_NEXT, cal.getTimeInMillis())
                .apply();
        return scheduleAt(c, cal.getTimeInMillis(), false);
    }

    /** One-off snooze; does not change the daily wake time. */
    static String snooze(Context c, int minutes) {
        long at = System.currentTimeMillis() + minutes * 60_000L;
        ZellaPrefs.get(c).edit().putLong(ZellaPrefs.WAKE_NEXT, at).apply();
        return scheduleAt(c, at, true);
    }

    /** Re-arm after boot / after firing, from saved prefs. */
    static String rescheduleFromPrefs(Context c) {
        android.content.SharedPreferences p = ZellaPrefs.get(c);
        if (!p.getBoolean(ZellaPrefs.WAKE_ENABLED, false)) return STATUS_ERROR;
        return scheduleDaily(c,
                p.getInt(ZellaPrefs.WAKE_HOUR, 7),
                p.getInt(ZellaPrefs.WAKE_MIN, 0),
                p.getString(ZellaPrefs.WAKE_LANG, "manglish"));
    }

    static void cancel(Context c) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am != null) am.cancel(pendingIntent(c, false));
        if (am != null) am.cancel(pendingIntent(c, true));
        ZellaPrefs.get(c).edit()
                .putBoolean(ZellaPrefs.WAKE_ENABLED, false)
                .putLong(ZellaPrefs.WAKE_NEXT, 0)
                .apply();
    }

    private static String scheduleAt(Context c, long triggerAt, boolean snooze) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return STATUS_ERROR;
        PendingIntent pi = pendingIntent(c, snooze);
        try {
            if (canScheduleExact(c)) {
                am.setExactAndAllowWhileIdle(
                        AlarmManager.RTC_WAKEUP, triggerAt, pi);
                return STATUS_EXACT;
            }
            Intent show = new Intent(c, MainActivity.class);
            PendingIntent showPi = PendingIntent.getActivity(c, 78, show,
                    PendingIntent.FLAG_IMMUTABLE
                            | PendingIntent.FLAG_UPDATE_CURRENT);
            am.setAlarmClock(new AlarmManager.AlarmClockInfo(triggerAt, showPi), pi);
            return STATUS_ALARM_CLOCK;
        } catch (SecurityException e) {
            // Exact-alarm permission revoked between check and set: retry
            // once through the permission-free alarm-clock path.
            try {
                Intent show = new Intent(c, MainActivity.class);
                PendingIntent showPi = PendingIntent.getActivity(c, 78, show,
                        PendingIntent.FLAG_IMMUTABLE
                                | PendingIntent.FLAG_UPDATE_CURRENT);
                am.setAlarmClock(
                        new AlarmManager.AlarmClockInfo(triggerAt, showPi), pi);
                return STATUS_ALARM_CLOCK;
            } catch (Exception e2) {
                return STATUS_ERROR;
            }
        } catch (Exception e) {
            return STATUS_ERROR;
        }
    }

    private static PendingIntent pendingIntent(Context c, boolean snooze) {
        Intent i = new Intent(c, WakeAlarmReceiver.class);
        i.putExtra("snooze", snooze);
        return PendingIntent.getBroadcast(c, snooze ? 79 : 77, i,
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }
}
