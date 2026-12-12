package com.aabith.zella;

import android.content.Context;
import android.content.SharedPreferences;

/** Shared native preference keys. Created by Aabith. */
final class ZellaPrefs {
    static final String FILE = "zella";
    static final String FLOATING = "floating";          // user toggle (desired state)
    static final String MUTED = "muted";                // shared JS + floating menu
    static final String FINGERPRINT_LOCK = "fingerprint_lock";
    static final String WAKE_ENABLED = "wake_enabled";
    static final String WAKE_HOUR = "wake_hour";
    static final String WAKE_MIN = "wake_min";
    static final String WAKE_LANG = "wake_lang";
    static final String WAKE_NEXT = "wake_next_trigger"; // epoch millis, 0 = none
    static final String LAST_CAPTURE_TIME = "last_capture_time";
    static final String GRAPHICS = "graphics";          // "low"|"medium"|"high"
    static final String FLOAT_TEXT = "float_text";      // expression-bubble / spoken need
    static final String FLOAT_MOOD = "float_mood";      // happy|hungry|sleepy|sad|love|neutral
    static final String USER_NAME = "user_name";        // for floating greetings
    static final String BUBBLE_X = "bubble_x";
    static final String BUBBLE_Y = "bubble_y";

    private ZellaPrefs() { }

    static SharedPreferences get(Context c) {
        return c.getSharedPreferences(FILE, Context.MODE_PRIVATE);
    }
}
