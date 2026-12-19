package studio.lineform.drawing;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.content.res.AssetManager;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Base64;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.net.URLConnection;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.atomic.AtomicBoolean;

/**
 * An offline host for the same site as the desktop edition. No network,
 * broad file access, WebView debugging, or automatic downloads.
 */
public final class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final int IMPORT_FILE = 10;
    private static final int EXPORT_FILE = 11;
    private WebView studio;
    private ValueCallback<Uri[]> fileChoice;
    private final AtomicBoolean saving = new AtomicBoolean();
    private final ExportBridge exportBridge = new ExportBridge();
    private File pendingExport;
    private boolean waitingForBack;
    private Back33 systemBack;

    @Override @SuppressLint("SetJavaScriptEnabled")
    public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setDecorFitsSystemWindows(false);
        FrameLayout safeArea = new FrameLayout(this);
        safeArea.setOnApplyWindowInsetsListener((view, insets) -> {
            Insets edges = insets.getInsets(WindowInsets.Type.systemBars()
                    | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
            view.setPadding(edges.left, edges.top, edges.right, edges.bottom);
            return WindowInsets.CONSUMED;
        });
        studio = new WebView(this);
        studio.setOverScrollMode(View.OVER_SCROLL_NEVER);
        studio.setVerticalScrollBarEnabled(false);
        studio.setHorizontalScrollBarEnabled(false);
        // Deliver pen pressure, tilt, coalesced events and palm handling to the
        // WebView directly. A parent gesture recogniser would steal pen strokes.
        WebSettings settings = studio.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setSupportZoom(false);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        settings.setCacheMode(WebSettings.LOAD_NO_CACHE);
        studio.setWebViewClient(new PackagedSite(getAssets()));
        studio.setWebChromeClient(new LocalChooser());
        studio.addJavascriptInterface(exportBridge, "InkAndroid");
        safeArea.addView(studio, new FrameLayout.LayoutParams(-1, -1));
        setContentView(safeArea);
        studio.loadUrl("https://" + HOST + "/");
        if (Build.VERSION.SDK_INT >= 33) systemBack = new Back33(this);
    }

    // Keep the platform gesture classes out of the pre-Android 13 code path.
    private static final class Back33 {
        private final android.window.OnBackInvokedDispatcher dispatcher;
        private final android.window.OnBackInvokedCallback callback;

        Back33(MainActivity activity) {
            dispatcher = activity.getOnBackInvokedDispatcher();
            callback = activity::requestPageBack;
            dispatcher.registerOnBackInvokedCallback(
                    android.window.OnBackInvokedDispatcher.PRIORITY_DEFAULT, callback);
        }

        void release() {
            dispatcher.unregisterOnBackInvokedCallback(callback);
        }
    }

    @SuppressWarnings("deprecation")
    @Override public void onBackPressed() {
        requestPageBack();
    }

    private void requestPageBack() {
        if (waitingForBack || isFinishing() || isDestroyed()) return;
        waitingForBack = true;
        studio.evaluateJavascript(
                "(function(){if(typeof window.lineformBack==='function')"
                + "return window.lineformBack()===true;"
                + "var d=document.querySelector('dialog[open]');"
                + "if(d){d.close();return true}return false})()",
                result -> {
                    waitingForBack = false;
                    if (isFinishing() || isDestroyed() || "true".equals(result)) return;
                    // At home keep the drawing session alive in Recents.
                    if (!moveTaskToBack(true)) finishAfterTransition();
                });
    }

    private static boolean fromPackage(Uri uri) {
        return "https".equals(uri.getScheme()) && HOST.equals(uri.getAuthority());
    }

    private static final class PackagedSite extends WebViewClient {
        private final AssetManager files;
        PackagedSite(AssetManager files) { this.files = files; }

        @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest request) {
            Uri uri = request.getUrl();
            // Never navigate a bridge-enabled WebView away from the local page.
            return !fromPackage(uri) || !request.isForMainFrame()
                    || !("/".equals(uri.getPath()) || "/index.html".equals(uri.getPath()));
        }

        private static String mime(String path) {
            String ext = path.substring(path.lastIndexOf('.') + 1).toLowerCase(Locale.US);
            switch (ext) {
                case "js": case "mjs": return "text/javascript";
                case "css": return "text/css";
                case "html": return "text/html";
                case "svg": return "image/svg+xml";
                case "json": return "application/json";
                case "webmanifest": return "application/manifest+json";
                case "woff": case "woff2": case "ttf": case "otf": return "font/" + ext;
                case "webp": case "avif": case "png": return "image/" + ext;
                case "wasm": return "application/wasm";
                default:
                    String type = URLConnection.guessContentTypeFromName(path);
                    return type == null ? "application/octet-stream" : type;
            }
        }

        @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest req) {
            Uri uri = req.getUrl();
            String path = uri.getPath();
            if (fromPackage(uri) && "GET".equals(req.getMethod()) && path != null
                    && path.startsWith("/") && !path.contains("..") && !path.contains("\\")
                    && path.indexOf('\0') < 0) {
                String asset = path.equals("/") ? "index.html" : path.substring(1);
                String type = mime(asset);
                Map<String, String> headers = new HashMap<>();
                headers.put("Cache-Control", "no-store");
                headers.put("X-Content-Type-Options", "nosniff");
                headers.put("Content-Security-Policy", "default-src 'self'; "
                        + "script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; "
                        + "img-src 'self' data: blob:; font-src 'self' data:; "
                        + "media-src 'self' data: blob:; worker-src 'self' blob:; "
                        + "object-src 'none'; frame-src 'none'; base-uri 'self'; form-action 'none'");
                try {
                    return new WebResourceResponse(type,
                            type.startsWith("text/") ? "UTF-8" : null,
                            200, "OK", headers, files.open(asset, AssetManager.ACCESS_STREAMING));
                } catch (IOException missing) {
                    // Explicit rejection avoids any fallback to a remote origin.
                }
            }
            return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found",
                    null, new ByteArrayInputStream(new byte[0]));
        }
    }

    private final class LocalChooser extends WebChromeClient {
        @Override public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback,
                FileChooserParams params) {
            if (fileChoice != null) fileChoice.onReceiveValue(null);
            fileChoice = callback;
            Intent select = new Intent(Intent.ACTION_OPEN_DOCUMENT)
                    .addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
            for (String type : params.getAcceptTypes()) {
                if (type.startsWith("image/")) {
                    select.setType("image/*").putExtra(Intent.EXTRA_MIME_TYPES, new String[]{"image/jpeg","image/png","image/webp"});
                    break;
                }
            }
            try {
                startActivityForResult(select, IMPORT_FILE);
            } catch (RuntimeException e) {
                fileChoice = null;
                callback.onReceiveValue(null);
                message("Could not open the file picker.");
            }
            return true;
        }
    }

    public final class ExportBridge {
        // Every unfinished backup is staged only in the private app cache. Chunking
        // avoids a single large cross-process JS argument and a second full decode.
        private File staging;
        private FileOutputStream sink;
        private String name;
        private String mimeType;

        @JavascriptInterface public synchronized boolean beginSave(String filename) {
            if (filename == null || isDestroyed() || !saving.compareAndSet(false, true)) return false;
            name = filename.replaceAll("[^a-zA-Z0-9._ -]", "_");
            String lower = name.toLowerCase(Locale.US);
            if (lower.endsWith(".json")) mimeType = "application/json";
            else if (lower.endsWith(".png")) mimeType = "image/png";
            else {
                saving.set(false);
                return false;
            }
            try {
                staging = File.createTempFile("lineform-export-", ".tmp", getCacheDir());
                sink = new FileOutputStream(staging);
                return true;
            } catch (IOException | RuntimeException e) {
                discardStaging();
                return false;
            }
        }

        // Each argument is the base64 payload of one Blob.slice(), no data URL header.
        @JavascriptInterface public synchronized boolean appendSave(String encoded) {
            if (sink == null) return false;
            try {
                if (encoded == null || encoded.isEmpty()) throw new IOException("Missing payload");
                sink.write(Base64.decode(encoded, Base64.DEFAULT));
                return true;
            } catch (IOException | RuntimeException e) {
                discardStaging();
                return false;
            }
        }

        @JavascriptInterface public synchronized boolean finishSave() {
            if (sink == null) return false;
            try {
                sink.close();
                sink = null;
                if (staging.length() == 0) throw new IOException("No data written");
            } catch (IOException | RuntimeException e) {
                discardStaging();
                return false;
            }
            File completed = staging;
            String title = name;
            String type = mimeType;
            staging = null;
            runOnUiThread(() -> chooseDestination(completed, title, type));
            return true;
        }

        @JavascriptInterface public synchronized void cancelSave() {
            if (staging != null) discardStaging();
        }

        private void discardStaging() {
            if (sink != null) {
                try { sink.close(); } catch (IOException ignored) { }
                sink = null;
            }
            if (staging != null) staging.delete();
            staging = null;
            saving.set(false);
        }

        // Convenience path for an individual PNG or small backup.
        @JavascriptInterface public synchronized boolean saveFile(String filename, String dataUrl) {
            if (filename == null || dataUrl == null) return false;
            int comma = dataUrl.indexOf(',');
            if (comma < 5 || comma > 256 || comma == dataUrl.length() - 1) return false;
            String meta = dataUrl.substring(0, comma).toLowerCase(Locale.US);
            String lower = filename.toLowerCase(Locale.US);
            boolean encoded = meta.endsWith(";base64");
            if (lower.endsWith(".png")) {
                if (!encoded || !meta.startsWith("data:image/png;")) return false;
            } else if (lower.endsWith(".json")) {
                if (!meta.startsWith("data:application/json") && !meta.startsWith("data:text/json")
                        && !meta.startsWith("data:text/plain")) return false;
            } else return false;
            if (!beginSave(filename)) return false;
            try {
                if (encoded) {
                    final int chunk = 64 * 1024;
                    for (int p = comma + 1; p < dataUrl.length(); p += chunk) {
                        if (!appendSave(dataUrl.substring(p, Math.min(p + chunk, dataUrl.length()))))
                            return false;
                    }
                } else {
                    sink.write(Uri.decode(dataUrl.substring(comma + 1)).getBytes(StandardCharsets.UTF_8));
                }
                return finishSave();
            } catch (IOException | RuntimeException e) {
                discardStaging();
                return false;
            }
        }
    }

    private void chooseDestination(File file, String name, String type) {
        if (isFinishing() || isDestroyed()) {
            file.delete();
            saving.set(false);
            return;
        }
        pendingExport = file;
        try {
            Intent pick = new Intent(Intent.ACTION_CREATE_DOCUMENT)
                    .addCategory(Intent.CATEGORY_OPENABLE).setType(type)
                    .putExtra(Intent.EXTRA_TITLE, name);
            startActivityForResult(pick, EXPORT_FILE);
        } catch (RuntimeException e) {
            file.delete();
            pendingExport = null;
            saving.set(false);
            message("Could not open the save picker.");
        }
    }

    private void message(String text) {
        Toast.makeText(getApplicationContext(), text, Toast.LENGTH_SHORT).show();
    }

    @Override protected void onActivityResult(int request, int result, Intent intent) {
        super.onActivityResult(request, result, intent);
        Uri uri = result == RESULT_OK && intent != null ? intent.getData() : null;
        boolean selected = uri != null && "content".equals(uri.getScheme());
        if (request == IMPORT_FILE && fileChoice != null) {
            ValueCallback<Uri[]> callback = fileChoice;
            fileChoice = null;
            callback.onReceiveValue(selected ? new Uri[]{uri} : null);
        } else if (request == EXPORT_FILE) {
            File file = pendingExport;
            pendingExport = null;
            if (!selected || file == null) {
                if (file != null) file.delete();
                saving.set(false);
                if (selected) message("The session changed. Please export again.");
                return;
            }
            new Thread(() -> {
                try {
                    copyToDocument(file, uri);
                    runOnUiThread(() -> message("Saved."));
                } catch (IOException | RuntimeException e) {
                    runOnUiThread(() -> message("Could not save. Check the destination and try again."));
                } finally {
                    file.delete();
                    saving.set(false);
                }
            }, "Lineform export").start();
        }
    }

    private void copyToDocument(File file, Uri uri) throws IOException {
        try (FileInputStream source = new FileInputStream(file);
             OutputStream out = getContentResolver().openOutputStream(uri, "w")) {
            if (out == null) throw new IOException("No stream");
            byte[] buf = new byte[64 * 1024];
            for (int read; (read = source.read(buf)) != -1;) out.write(buf, 0, read);
        }
    }

    @Override protected void onPause() {
        if (studio != null) studio.onPause();
        super.onPause();
    }

    @Override protected void onResume() {
        super.onResume();
        if (studio != null) studio.onResume();
    }

    @Override protected void onDestroy() {
        if (systemBack != null) systemBack.release();
        exportBridge.cancelSave();
        if (pendingExport != null) pendingExport.delete();
        if (fileChoice != null) fileChoice.onReceiveValue(null);
        if (studio != null) {
            studio.removeJavascriptInterface("InkAndroid");
            studio.destroy();
        }
        super.onDestroy();
    }
}

