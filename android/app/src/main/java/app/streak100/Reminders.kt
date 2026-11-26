package app.streak100

import android.Manifest
import android.app.AlarmManager
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.SharedPreferences
import android.content.pm.PackageManager
import android.os.Build
import androidx.core.app.NotificationCompat
import androidx.health.connect.client.HealthConnectClient
import androidx.health.connect.client.permission.HealthPermission
import androidx.health.connect.client.records.StepsRecord
import androidx.health.connect.client.request.AggregateRequest
import androidx.health.connect.client.time.TimeRangeFilter
import java.time.Instant
import java.time.LocalDate
import java.time.ZoneId
import java.util.Calendar
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withTimeoutOrNull

/** What the app tells the background code: reminder times, goal targets and texts. Written by BackgroundPlugin. */
object Watch {
    fun prefs(ctx: Context): SharedPreferences = ctx.getSharedPreferences("watch", Context.MODE_PRIVATE)
    fun today(): String = LocalDate.now().toString() // YYYY-MM-DD, same as the app's day keys

    fun times(ctx: Context): List<String> =
        prefs(ctx).getString("times", "").orEmpty().split(",").filter { Regex("([01]\\d|2[0-3]):[0-5]\\d").matches(it) }

    fun targets(ctx: Context): List<Int> =
        prefs(ctx).getString("targets", "").orEmpty().split(",").mapNotNull { it.toIntOrNull() }
}

/** Exact alarms: a quiet steps check 5 minutes before every reminder, and the reminder itself. */
object ReminderScheduler {
    const val ACTION_CHECK = "app.streak100.CHECK"
    const val ACTION_NOTIFY = "app.streak100.NOTIFY"
    const val LEAD_MINUTES = 5
    private const val CHECK_BASE = 2000
    private const val NOTIFY_BASE = 3000
    private const val MAX_TIMES = 8

    private fun nextAt(hour: Int, minute: Int, shiftMinutes: Int): Long {
        val c = Calendar.getInstance()
        c.set(Calendar.HOUR_OF_DAY, hour)
        c.set(Calendar.MINUTE, minute)
        c.set(Calendar.SECOND, 0)
        c.set(Calendar.MILLISECOND, 0)
        c.add(Calendar.MINUTE, shiftMinutes)
        val now = System.currentTimeMillis()
        while (c.timeInMillis <= now) c.add(Calendar.DAY_OF_MONTH, 1)
        return c.timeInMillis
    }

    private fun pending(ctx: Context, action: String, code: Int): PendingIntent {
        val intent = Intent(ctx, ReminderReceiver::class.java).setAction(action)
        return PendingIntent.getBroadcast(ctx, code, intent, PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
    }

    fun canScheduleExact(ctx: Context): Boolean {
        val am = ctx.getSystemService(Context.ALARM_SERVICE) as AlarmManager
        return Build.VERSION.SDK_INT < Build.VERSION_CODES.S || am.canScheduleExactAlarms()
    }

    private fun set(ctx: Context, at: Long, pi: PendingIntent) {
        val am = ctx.getSystemService(Context.ALARM_SERVICE) as AlarmManager
        if (canScheduleExact(ctx)) am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi)
        else am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi)
    }

    fun cancelAll(ctx: Context) {
        val am = ctx.getSystemService(Context.ALARM_SERVICE) as AlarmManager
        for (i in 0 until MAX_TIMES) {
            am.cancel(pending(ctx, ACTION_CHECK, CHECK_BASE + i))
            am.cancel(pending(ctx, ACTION_NOTIFY, NOTIFY_BASE + i))
        }
    }

    /** Idempotent: drops every alarm and sets the next occurrence of each one. Called after every firing. */
    @Synchronized
    fun scheduleAll(ctx: Context) {
        cancelAll(ctx)
        Watch.times(ctx).take(MAX_TIMES).forEachIndexed { i, t ->
            val (h, m) = t.split(":").map { it.toInt() }
            set(ctx, nextAt(h, m, -LEAD_MINUTES), pending(ctx, ACTION_CHECK, CHECK_BASE + i))
            set(ctx, nextAt(h, m, 0), pending(ctx, ACTION_NOTIFY, NOTIFY_BASE + i))
        }
    }
}

/** Reads today's steps from Health Connect without the app being open (needs the background-read permission). */
object StepsReader {
    suspend fun refresh(ctx: Context) {
        try {
            if (HealthConnectClient.getSdkStatus(ctx) != HealthConnectClient.SDK_AVAILABLE) return
            val client = HealthConnectClient.getOrCreate(ctx)
            val granted = client.permissionController.getGrantedPermissions()
            if (HealthPermission.getReadPermission(StepsRecord::class) !in granted) return
            val zone = ZoneId.systemDefault()
            val start = LocalDate.now().atStartOfDay(zone).toInstant()
            val result = client.aggregate(AggregateRequest(setOf(StepsRecord.COUNT_TOTAL), TimeRangeFilter.between(start, Instant.now())))
            val total = result[StepsRecord.COUNT_TOTAL] ?: 0L
            Watch.prefs(ctx).edit()
                .putLong("steps", total)
                .putString("stepsDay", Watch.today())
                .putLong("checkedAt", System.currentTimeMillis())
                .apply()
        } catch (e: CancellationException) {
            throw e
        } catch (e: Exception) {
            // no background permission yet, or Health Connect is busy: keep the last known value
        }
    }
}

object Notifier {
    private const val CHANNEL = "goal"

    /** True when something is still open today. Unknown steps count as "open", so a reminder is never lost by mistake. */
    fun shouldRemind(ctx: Context): Boolean {
        val p = Watch.prefs(ctx)
        val today = Watch.today()
        val targets = Watch.targets(ctx)
        val hasManual = p.getBoolean("hasManual", false)
        if (targets.isEmpty() && !hasManual) return false
        val steps = if (p.getString("stepsDay", "") == today) p.getLong("steps", -1L) else -1L
        val stepsOpen = targets.any { steps < it }
        val manualOpen = hasManual && (p.getString("day", "") != today || p.getBoolean("manualOpen", true))
        return stepsOpen || manualOpen
    }

    fun show(ctx: Context) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU &&
            ctx.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED
        ) return
        val p = Watch.prefs(ctx)
        val nm = ctx.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        nm.createNotificationChannel(
            NotificationChannel(CHANNEL, p.getString("channel", "Goal reminders"), NotificationManager.IMPORTANCE_HIGH)
        )
        val open = PendingIntent.getActivity(
            ctx, 0,
            Intent(ctx, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP),
            PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
        )
        val notification = NotificationCompat.Builder(ctx, CHANNEL)
            .setSmallIcon(R.drawable.ic_stat_goal)
            .setContentTitle(p.getString("title", "Series 100"))
            .setContentText(p.getString("body", ""))
            .setContentIntent(open)
            .setAutoCancel(true)
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .build()
        nm.notify(4000, notification)
    }
}

class ReminderReceiver : BroadcastReceiver() {
    override fun onReceive(ctx: Context, intent: Intent) {
        val action = intent.action ?: return
        val pending = goAsync()
        CoroutineScope(Dispatchers.Default).launch {
            try {
                when (action) {
                    ReminderScheduler.ACTION_CHECK -> {
                        withTimeoutOrNull(8000) { StepsReader.refresh(ctx) }
                    }
                    ReminderScheduler.ACTION_NOTIFY -> {
                        withTimeoutOrNull(8000) { StepsReader.refresh(ctx) }
                        if (Notifier.shouldRemind(ctx)) Notifier.show(ctx)
                    }
                }
            } catch (e: Exception) {
                // a failed read or notification must never stop tomorrow's alarms
            } finally {
                try {
                    ReminderScheduler.scheduleAll(ctx)
                } catch (e: Exception) {
                    // nothing more to do here
                }
                pending.finish()
            }
        }
    }
}

/** Alarms do not survive a reboot or an app update, so they are set again. */
class BootReceiver : BroadcastReceiver() {
    override fun onReceive(ctx: Context, intent: Intent) {
        val action = intent.action
        val resetActions = setOf(
            Intent.ACTION_BOOT_COMPLETED,
            Intent.ACTION_MY_PACKAGE_REPLACED,
            Intent.ACTION_TIME_CHANGED,
            Intent.ACTION_TIMEZONE_CHANGED,
            AlarmManager.ACTION_SCHEDULE_EXACT_ALARM_PERMISSION_STATE_CHANGED
        )
        if (action in resetActions) {
            ReminderScheduler.scheduleAll(ctx)
        }
    }
}
