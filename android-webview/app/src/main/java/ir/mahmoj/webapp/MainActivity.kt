package ir.mahmoj.webapp

import android.annotation.SuppressLint
import android.app.Activity
import android.app.DownloadManager
import android.Manifest
import android.content.pm.PackageManager
import android.os.Build
import android.content.ContentValues
import android.provider.MediaStore
import java.io.File
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.os.Environment
import android.view.View
import android.webkit.DownloadListener
import android.webkit.JavascriptInterface
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.view.WindowManager
import android.webkit.CookieManager
import android.webkit.URLUtil
import android.util.Base64
import android.widget.Toast

class MainActivity : Activity() {
    private lateinit var webView: WebView
    private val homeUrl = "https://mahmoj.github.io/"
    private var showingOfflineFallback = false
    private var fileChooserCallback: ValueCallback<Array<Uri>>? = null
    private var pendingBlobBytes: ByteArray? = null
    private var pendingBlobName = "download"
    private var pendingBlobMime = "application/octet-stream"
    private var pendingDownload: Array<String>? = null

    companion object {
        private const val FILE_CHOOSER_REQUEST = 4101
        private const val CREATE_BLOB_REQUEST = 4102
        private const val STORAGE_PERMISSION_REQUEST = 4103
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.decorView.systemUiVisibility =
            (View.SYSTEM_UI_FLAG_FULLSCREEN
            or View.SYSTEM_UI_FLAG_LAYOUT_STABLE
            or View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
            or View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY)
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)

        webView = WebView(this)
        webView.layoutParams = FrameLayout.LayoutParams(
            FrameLayout.LayoutParams.MATCH_PARENT,
            FrameLayout.LayoutParams.MATCH_PARENT
        )
        webView.setBackgroundColor(android.graphics.Color.rgb(0, 13, 24))
        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            databaseEnabled = true
            loadsImagesAutomatically = true
            mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
            useWideViewPort = true
            loadWithOverviewMode = true
            javaScriptCanOpenWindowsAutomatically = true
            setSupportMultipleWindows(false)
            cacheMode = WebSettings.LOAD_DEFAULT
            allowFileAccess = false
            allowContentAccess = true
        }

        webView.addJavascriptInterface(BlobDownloadBridge(), "AndroidFileBridge")
        webView.webChromeClient = object : WebChromeClient() {
            override fun onShowFileChooser(
                webView: WebView?,
                filePathCallback: ValueCallback<Array<Uri>>?,
                fileChooserParams: FileChooserParams?
            ): Boolean {
                fileChooserCallback?.onReceiveValue(null)
                fileChooserCallback = filePathCallback

                val acceptTypes = fileChooserParams?.acceptTypes
                    ?.filter { it.isNotBlank() }
                    ?.toTypedArray()
                    ?: emptyArray()
                val mimeTypes = acceptTypes
                    .flatMap { it.split(",") }
                    .map { it.trim() }
                    .filter { it.isNotBlank() }
                    .toTypedArray()

                val intent = Intent(Intent.ACTION_GET_CONTENT).apply {
                    addCategory(Intent.CATEGORY_OPENABLE)
                    type = if (mimeTypes.size == 1) mimeTypes[0] else "*/*"
                    if (mimeTypes.size > 1) putExtra(Intent.EXTRA_MIME_TYPES, mimeTypes)
                    putExtra(Intent.EXTRA_ALLOW_MULTIPLE, fileChooserParams?.mode == FileChooserParams.MODE_OPEN_MULTIPLE)
                }

                return try {
                    startActivityForResult(
                        Intent.createChooser(intent, "انتخاب فایل"),
                        FILE_CHOOSER_REQUEST
                    )
                    true
                } catch (_: Exception) {
                    fileChooserCallback?.onReceiveValue(null)
                    fileChooserCallback = null
                    false
                }
            }
        }

        webView.setDownloadListener(DownloadListener { url, userAgent, contentDisposition, mimeType, _ ->
            val fileName = URLUtil.guessFileName(url, contentDisposition, mimeType)
            val safeName = fileName.replace(Regex("[\\\\/:*?\"<>|]"), "_").ifBlank { "download" }
            if (url.startsWith("blob:") || url.startsWith("data:")) {
                val encodedUrl = org.json.JSONObject.quote(url)
                val encodedName = org.json.JSONObject.quote(safeName)
                val encodedMime = org.json.JSONObject.quote(mimeType ?: "application/octet-stream")
                webView.evaluateJavascript(
                    "(function(){fetch($encodedUrl).then(r=>r.blob()).then(b=>{let fr=new FileReader();fr.onloadend=()=>AndroidFileBridge.saveBlob(String(fr.result).split(',')[1],$encodedName,b.type||$encodedMime);fr.readAsDataURL(b);}).catch(e=>console.error(e));})();",
                    null
                )
            } else {
                startDownload(url, userAgent, contentDisposition, mimeType, safeName)
            }
        })

        webView.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                val uri = request.url
                val host = uri.host ?: return false
                return if (host == "mahmoj.github.io" || host.endsWith(".mahmoj.github.io")) {
                    false
                } else {
                    try {
                        startActivity(Intent(Intent.ACTION_VIEW, uri))
                    } catch (_: Exception) { }
                    true
                }
            }

            override fun onReceivedError(view: WebView, request: WebResourceRequest, error: WebResourceError) {
                if (request.isForMainFrame && !showingOfflineFallback) {
                    showingOfflineFallback = true
                    view.loadUrl(homeUrl + "offline.html")
                }
            }

            override fun onPageFinished(view: WebView, url: String) {
                if (!url.endsWith("offline.html")) showingOfflineFallback = false
                if (url.startsWith(homeUrl)) installBlobDownloadHandler(view)
            }
        }

        setContentView(webView)
        if (savedInstanceState == null) webView.loadUrl(homeUrl)
        else webView.restoreState(savedInstanceState)
    }

    private fun installBlobDownloadHandler(view: WebView) {
        val script = """
            (function() {
              if (window.__androidBlobHandlerInstalled) return;
              window.__androidBlobHandlerInstalled = true;
              document.addEventListener('click', function(event) {
                var node = event.target;
                var anchor = node && node.closest ? node.closest('a') : null;
                if (!anchor || !anchor.href || (!anchor.href.startsWith('blob:') && !anchor.href.startsWith('data:'))) return;
                event.preventDefault();
                event.stopImmediatePropagation();
                fetch(anchor.href).then(function(response) { return response.blob(); }).then(function(blob) {
                  var reader = new FileReader();
                  reader.onloadend = function() {
                    var dataUrl = String(reader.result || '');
                    var comma = dataUrl.indexOf(',');
                    if (comma >= 0 && window.AndroidFileBridge) {
                      AndroidFileBridge.saveBlob(dataUrl.substring(comma + 1), anchor.download || 'download', blob.type || 'application/octet-stream');
                    }
                  };
                  reader.readAsDataURL(blob);
                }).catch(function(error) { console.error('Local download failed', error); });
              }, true);
            })();
        """.trimIndent()
        view.evaluateJavascript(script, null)
    }

    private fun startDownload(url: String, userAgent: String, contentDisposition: String?, mimeType: String?, fileName: String) {
        if (Build.VERSION.SDK_INT <= Build.VERSION_CODES.P &&
            checkSelfPermission(Manifest.permission.WRITE_EXTERNAL_STORAGE) != PackageManager.PERMISSION_GRANTED) {
            pendingDownload = arrayOf(url, userAgent, contentDisposition ?: "", mimeType ?: "", fileName)
            requestPermissions(arrayOf(Manifest.permission.WRITE_EXTERNAL_STORAGE), STORAGE_PERMISSION_REQUEST)
            return
        }
        try {
            val uri = Uri.parse(url)
            require(uri.scheme == "https" || uri.scheme == "http") { "Only HTTP(S) downloads are supported by Download Manager" }
            val request = DownloadManager.Request(uri)
            request.setTitle(fileName)
            request.setDescription("ذخیره در پوشه Downloads/Mahdi Mojahed")
            request.setMimeType(mimeType?.takeIf { it.isNotBlank() } ?: "application/octet-stream")
            request.addRequestHeader("User-Agent", userAgent)
            val cookies = CookieManager.getInstance().getCookie(url)
            if (!cookies.isNullOrBlank()) request.addRequestHeader("Cookie", cookies)
            request.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED)
            request.setAllowedOverMetered(true)
            request.setAllowedOverRoaming(false)
            request.setDestinationInExternalPublicDir(
                Environment.DIRECTORY_DOWNLOADS,
                "Mahdi Mojahed/$fileName"
            )
            val manager = getSystemService(DOWNLOAD_SERVICE) as DownloadManager
            val id = manager.enqueue(request)
            if (id <= 0L) throw IllegalStateException("Android Download Manager rejected the request")
            Toast.makeText(this, "دانلود آغاز شد؛ مسیر: Downloads/Mahdi Mojahed", Toast.LENGTH_LONG).show()
        } catch (e: Exception) {
            Toast.makeText(this, "خطای دانلود: ${e.localizedMessage ?: e.javaClass.simpleName}", Toast.LENGTH_LONG).show()
        }
    }

    @Deprecated("Deprecated in Android")
    override fun onRequestPermissionsResult(requestCode: Int, permissions: Array<out String>, grantResults: IntArray) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults)
        if (requestCode == STORAGE_PERMISSION_REQUEST) {
            val pending = pendingDownload
            pendingDownload = null
            if (grantResults.isNotEmpty() && grantResults[0] == PackageManager.PERMISSION_GRANTED && pending != null) {
                startDownload(pending[0], pending[1], pending[2], pending[3], pending[4])
            } else {
                Toast.makeText(this, "برای ذخیره فایل، مجوز حافظه لازم است.", Toast.LENGTH_LONG).show()
            }
        }
    }

    inner class BlobDownloadBridge {
        @JavascriptInterface
        fun saveBlob(base64Data: String, fileName: String, mimeType: String) {
            runOnUiThread {
                try {
                    val bytes = Base64.decode(base64Data, Base64.DEFAULT)
                    if (bytes.size > 40 * 1024 * 1024) {
                        Toast.makeText(this@MainActivity, "حجم فایل برای ذخیره‌سازی مستقیم بیش از حد مجاز است.", Toast.LENGTH_LONG).show()
                        return@runOnUiThread
                    }
                    pendingBlobBytes = bytes
                    pendingBlobName = fileName.substringAfterLast('/').substringAfterLast('\\').ifBlank { "download" }
                    pendingBlobMime = mimeType.ifBlank { "application/octet-stream" }
                    val intent = Intent(Intent.ACTION_CREATE_DOCUMENT).apply {
                        addCategory(Intent.CATEGORY_OPENABLE)
                        type = pendingBlobMime
                        putExtra(Intent.EXTRA_TITLE, pendingBlobName)
                    }
                    startActivityForResult(intent, CREATE_BLOB_REQUEST)
                } catch (_: Exception) {
                    Toast.makeText(this@MainActivity, "آماده‌سازی فایل برای ذخیره ناموفق بود.", Toast.LENGTH_LONG).show()
                }
            }
        }
    }

    @Deprecated("Deprecated in Android")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        if (requestCode == FILE_CHOOSER_REQUEST) {
            val callback = fileChooserCallback
            fileChooserCallback = null
            if (callback != null) {
                val results = if (resultCode == RESULT_OK && data != null) {
                    val clipData = data.clipData
                    when {
                        clipData != null -> Array(clipData.itemCount) { index -> clipData.getItemAt(index).uri }
                        data.data != null -> arrayOf(data.data!!)
                        else -> null
                    }
                } else null
                callback.onReceiveValue(results)
            }
        } else if (requestCode == CREATE_BLOB_REQUEST) {
            val bytes = pendingBlobBytes
            pendingBlobBytes = null
            if (resultCode == RESULT_OK && data?.data != null && bytes != null) {
                try {
                    contentResolver.openOutputStream(data.data!!)?.use { it.write(bytes) }
                    Toast.makeText(this, "فایل با موفقیت ذخیره شد.", Toast.LENGTH_LONG).show()
                } catch (_: Exception) {
                    Toast.makeText(this, "ذخیره فایل ناموفق بود.", Toast.LENGTH_LONG).show()
                }
            }
        }
    }

    override fun onSaveInstanceState(outState: Bundle) {
        webView.saveState(outState)
        super.onSaveInstanceState(outState)
    }

    @Deprecated("Deprecated in Android")
    override fun onBackPressed() {
        if (::webView.isInitialized && webView.canGoBack()) webView.goBack()
        else super.onBackPressed()
    }

    override fun onDestroy() {
        fileChooserCallback?.onReceiveValue(null)
        fileChooserCallback = null
        if (::webView.isInitialized) webView.destroy()
        super.onDestroy()
    }
}
