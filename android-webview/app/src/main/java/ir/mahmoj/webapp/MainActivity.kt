package ir.mahmoj.webapp

import android.annotation.SuppressLint
import android.app.Activity
import android.app.DownloadManager
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.os.Environment
import android.provider.OpenableColumns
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

    companion object {
        private const val FILE_CHOOSER_REQUEST = 4101
        private const val CREATE_BLOB_REQUEST = 4102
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
            try {
                val request = DownloadManager.Request(Uri.parse(url))
                val fileName = URLUtil.guessFileName(url, contentDisposition, mimeType)
                request.setTitle(fileName)
                request.setDescription("در حال دانلود فایل")
                request.setMimeType(mimeType ?: "application/octet-stream")
                request.addRequestHeader("User-Agent", userAgent)
                val cookies = CookieManager.getInstance().getCookie(url)
                if (!cookies.isNullOrBlank()) request.addRequestHeader("Cookie", cookies)
                request.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED)
                request.setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, fileName)
                val manager = getSystemService(DOWNLOAD_SERVICE) as DownloadManager
                manager.enqueue(request)
                Toast.makeText(this, "دانلود آغاز شد؛ پوشه Downloads را بررسی کن.", Toast.LENGTH_LONG).show()
            } catch (_: Exception) {
                Toast.makeText(this, "شروع دانلود ممکن نشد.", Toast.LENGTH_LONG).show()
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
                var anchor = node && node.closest ? node.closest('a[download]') : null;
                if (!anchor || !anchor.href || !anchor.href.startsWith('blob:')) return;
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
                }).catch(function(error) { console.error('Blob download failed', error); });
              }, true);
            })();
        """.trimIndent()
        view.evaluateJavascript(script, null)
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
