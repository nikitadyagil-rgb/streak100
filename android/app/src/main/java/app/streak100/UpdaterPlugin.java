package app.streak100;

import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import androidx.core.content.FileProvider;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URI;
import java.net.URL;
import java.util.concurrent.atomic.AtomicBoolean;

/**
 * Downloads a new APK from this app's GitHub Releases and hands it to the system installer.
 * Accepted: the exact release-download path on github.com, and the two GitHub hosts such downloads redirect to.
 * The file must be this same package with a higher version code; Android itself checks the signature.
 */
@CapacitorPlugin(name = "Updater")
public class UpdaterPlugin extends Plugin {
    private static final String RELEASE_PATH = "/nikitadyagil-rgb/streak100/releases/download/";
    private static final String[] REDIRECT_HOSTS = {"objects.githubusercontent.com", "release-assets.githubusercontent.com"};
    private static final int MAX_REDIRECTS = 5;
    private static final long MAX_BYTES = 200L * 1024 * 1024;
    private static final long MAX_MILLIS = 5L * 60 * 1000;

    private final AtomicBoolean busy = new AtomicBoolean(false);

    /** Strict check of the start URL: https, github.com, no user info/query, normalized release path only. */
    static boolean isReleaseUrl(String url) {
        if (url == null || url.length() > 300 || url.contains("%") || url.contains("\\")) return false;
        try {
            URI u = new URI(url);
            if (!"https".equals(u.getScheme()) || !"github.com".equals(u.getHost())) return false;
            if (u.getUserInfo() != null || u.getQuery() != null || u.getFragment() != null || u.getPort() != -1) return false;
            String path = u.getPath();
            return path != null && path.equals(u.normalize().getPath()) && path.startsWith(RELEASE_PATH)
                && path.endsWith(".apk") && !path.contains("..");
        } catch (Exception e) {
            return false;
        }
    }

    private static boolean isRedirectAllowed(URL u) {
        if (!"https".equals(u.getProtocol()) || u.getUserInfo() != null) return false;
        String host = u.getHost();
        if ("github.com".equals(host)) return isReleaseUrl(u.toString());
        for (String h : REDIRECT_HOSTS) if (h.equals(host)) return true;
        return false;
    }

    @PluginMethod
    public void install(PluginCall call) {
        final String url = call.getString("url");
        if (!isReleaseUrl(url)) {
            call.reject("Недопустимый адрес обновления");
            return;
        }
        Context ctx = getContext();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && !ctx.getPackageManager().canRequestPackageInstalls()) {
            Intent settings = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + ctx.getPackageName()));
            settings.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            ctx.startActivity(settings);
            JSObject res = new JSObject();
            res.put("needsPermission", true);
            call.resolve(res);
            return;
        }
        if (!busy.compareAndSet(false, true)) {
            call.reject("Загрузка уже идёт");
            return;
        }
        new Thread(() -> {
            try {
                download(call, url);
            } finally {
                busy.set(false);
            }
        }).start();
    }

    private void download(PluginCall call, String startUrl) {
        Context ctx = getContext();
        File dir = new File(ctx.getCacheDir(), "updates");
        if (!dir.exists() && !dir.mkdirs()) {
            call.reject("Нет места для загрузки");
            return;
        }
        File out = new File(dir, "update.apk");
        //noinspection ResultOfMethodCallIgnored
        out.delete();
        HttpURLConnection conn = null;
        final long started = System.currentTimeMillis();
        try {
            String current = startUrl;
            for (int hop = 0; ; hop++) {
                if (hop > MAX_REDIRECTS) throw new IOException("Слишком много перенаправлений");
                URL u = new URL(current);
                if (hop == 0 ? !isReleaseUrl(current) : !isRedirectAllowed(u)) throw new IOException("Недопустимый адрес");
                conn = (HttpURLConnection) u.openConnection();
                conn.setInstanceFollowRedirects(false);
                conn.setConnectTimeout(15000);
                conn.setReadTimeout(30000);
                int code = conn.getResponseCode();
                if (code >= 300 && code < 400) {
                    String loc = conn.getHeaderField("Location");
                    conn.disconnect();
                    if (loc == null) throw new IOException("Пустое перенаправление");
                    current = new URL(u, loc).toString();
                    continue;
                }
                if (code != 200) throw new IOException("HTTP " + code);
                break;
            }
            long total = conn.getContentLengthLong();
            long done = 0;
            int lastPct = -1;
            try (InputStream in = conn.getInputStream(); OutputStream os = new FileOutputStream(out)) {
                byte[] buf = new byte[32768];
                int n;
                while ((n = in.read(buf)) != -1) {
                    os.write(buf, 0, n);
                    done += n;
                    if (done > MAX_BYTES) throw new IOException("Файл слишком большой");
                    if (System.currentTimeMillis() - started > MAX_MILLIS) throw new IOException("Загрузка слишком долгая");
                    if (total > 0) {
                        int pct = (int) (done * 100 / total);
                        if (pct != lastPct) {
                            lastPct = pct;
                            JSObject e = new JSObject();
                            e.put("percent", pct);
                            notifyListeners("progress", e);
                        }
                    }
                }
            }
            verifyAndInstall(call, out);
        } catch (Exception e) {
            //noinspection ResultOfMethodCallIgnored
            out.delete();
            call.reject(e.getMessage() != null ? e.getMessage() : "Ошибка загрузки");
        } finally {
            if (conn != null) conn.disconnect();
        }
    }

    private static long versionCode(PackageInfo p) {
        return Build.VERSION.SDK_INT >= Build.VERSION_CODES.P ? p.getLongVersionCode() : p.versionCode;
    }

    private void verifyAndInstall(PluginCall call, File apk) throws Exception {
        Context ctx = getContext();
        PackageInfo fresh = ctx.getPackageManager().getPackageArchiveInfo(apk.getAbsolutePath(), 0);
        PackageInfo installed = ctx.getPackageManager().getPackageInfo(ctx.getPackageName(), 0);
        if (fresh == null || !ctx.getPackageName().equals(fresh.packageName)) {
            throw new IOException("Файл не от этого приложения");
        }
        if (versionCode(fresh) <= versionCode(installed)) {
            throw new IOException("Это не новая версия");
        }
        Uri uri = FileProvider.getUriForFile(ctx, ctx.getPackageName() + ".fileprovider", apk);
        Intent intent = new Intent(Intent.ACTION_VIEW);
        intent.setDataAndType(uri, "application/vnd.android.package-archive");
        intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
        ctx.startActivity(intent);
        JSObject res = new JSObject();
        res.put("started", true);
        call.resolve(res);
    }
}
