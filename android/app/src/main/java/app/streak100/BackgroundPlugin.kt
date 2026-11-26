package app.streak100

import android.content.Intent
import android.net.Uri
import android.provider.Settings
import androidx.activity.result.ActivityResult
import androidx.health.connect.client.HealthConnectClient
import androidx.health.connect.client.PermissionController
import androidx.health.connect.client.permission.HealthPermission
import androidx.health.connect.client.records.StepsRecord
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.ActivityCallback
import com.getcapacitor.annotation.CapacitorPlugin
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch

/** Bridge for the quiet steps check before reminders: configure it, ask for the background permission, read its status. */
@CapacitorPlugin(name = "Background")
class BackgroundPlugin : Plugin() {

    /**
     * {times:["17:00"], targets:[6000], hasManual:bool, manualOpen:bool, day:"YYYY-MM-DD",
     *  steps:int, stepsDay:"YYYY-MM-DD", title, body, channel}
     * `steps` is what the app itself last read: it keeps the reminder honest even when the phone does not allow
     * background reading.
     */
    @PluginMethod
    fun configure(call: PluginCall) {
        try {
            val timeRe = Regex("([01]\\d|2[0-3]):[0-5]\\d")
            val times = call.getArray("times")
            val targets = call.getArray("targets")
            val timeList = (0 until (times?.length() ?: 0)).map { times!!.getString(it) }.filter { timeRe.matches(it) }
            val targetList = (0 until (targets?.length() ?: 0)).map { targets!!.getInt(it) }.filter { it in 1..999999 }
            val prefs = Watch.prefs(context)
            val edit = prefs.edit()
                .putString("times", timeList.joinToString(","))
                .putString("targets", targetList.joinToString(","))
                .putBoolean("hasManual", call.getBoolean("hasManual", false) == true)
                .putBoolean("manualOpen", call.getBoolean("manualOpen", true) == true)
                .putString("day", call.getString("day", ""))
                .putString("title", call.getString("title", "Series 100"))
                .putString("body", call.getString("body", ""))
                .putString("channel", call.getString("channel", "Goal reminders"))
            val appDay = call.getString("stepsDay", "") ?: ""
            val appSteps = (call.getInt("steps", -1) ?: -1).toLong()
            if (appDay == Watch.today() && appSteps >= 0) {
                val known = if (prefs.getString("stepsDay", "") == appDay) prefs.getLong("steps", -1L) else -1L
                edit.putString("stepsDay", appDay).putLong("steps", maxOf(known, appSteps))
            }
            edit.apply()
            ReminderScheduler.scheduleAll(context)
            call.resolve()
        } catch (e: Exception) {
            call.reject(e.message ?: "Не удалось настроить напоминания")
        }
    }

    /** {available, stepsGranted, backgroundGranted, exact} */
    @PluginMethod
    fun status(call: PluginCall) {
        CoroutineScope(Dispatchers.IO).launch {
            val res = JSObject()
            res.put("exact", ReminderScheduler.canScheduleExact(context))
            try {
                val available = HealthConnectClient.getSdkStatus(context) == HealthConnectClient.SDK_AVAILABLE
                res.put("available", available)
                if (available) {
                    val granted = HealthConnectClient.getOrCreate(context).permissionController.getGrantedPermissions()
                    res.put("stepsGranted", HealthPermission.getReadPermission(StepsRecord::class) in granted)
                    res.put("backgroundGranted", HealthPermission.PERMISSION_READ_HEALTH_DATA_IN_BACKGROUND in granted)
                } else {
                    res.put("stepsGranted", false)
                    res.put("backgroundGranted", false)
                }
            } catch (e: Exception) {
                res.put("available", false)
                res.put("stepsGranted", false)
                res.put("backgroundGranted", false)
            }
            call.resolve(res)
        }
    }

    /** Opens the Health Connect permission sheet for steps plus background reading. */
    @PluginMethod
    fun requestBackground(call: PluginCall) {
        try {
            val permissions = setOf(
                HealthPermission.getReadPermission(StepsRecord::class),
                HealthPermission.PERMISSION_READ_HEALTH_DATA_IN_BACKGROUND
            )
            val intent = PermissionController.createRequestPermissionResultContract().createIntent(context, permissions)
            startActivityForResult(call, intent, "permissionResult")
        } catch (e: Exception) {
            call.reject(e.message ?: "Health Connect недоступен")
        }
    }

    /** The sheet reports nothing useful here: the page asks for `status` again afterwards. */
    @ActivityCallback
    private fun permissionResult(call: PluginCall, result: ActivityResult) {
        call.resolve()
    }

    @PluginMethod
    fun openExactSettings(call: PluginCall) {
        val intent = Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM, Uri.parse("package:" + context.packageName))
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        context.startActivity(intent)
        call.resolve()
    }
}
