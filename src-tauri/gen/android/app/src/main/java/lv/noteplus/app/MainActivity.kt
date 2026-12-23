package lv.noteplus.app

import android.annotation.SuppressLint
import android.content.pm.PackageManager
import android.graphics.Color
import android.graphics.drawable.GradientDrawable
import android.os.Build
import android.os.Bundle
import android.util.Log
import android.util.Size
import android.view.Gravity
import android.view.HapticFeedbackConstants
import android.view.View
import android.view.ViewGroup
import android.webkit.JavascriptInterface
import android.webkit.WebView
import android.widget.FrameLayout
import android.widget.TextView
import androidx.activity.OnBackPressedCallback
import androidx.activity.enableEdgeToEdge
import androidx.camera.core.CameraSelector
import androidx.camera.core.ImageAnalysis
import androidx.camera.core.Preview
import androidx.camera.core.resolutionselector.ResolutionSelector
import androidx.camera.core.resolutionselector.ResolutionStrategy
import androidx.camera.lifecycle.ProcessCameraProvider
import androidx.camera.view.PreviewView
import androidx.core.content.ContextCompat
import androidx.core.graphics.Insets
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import com.google.mlkit.vision.barcode.BarcodeScannerOptions
import com.google.mlkit.vision.barcode.BarcodeScanning
import com.google.mlkit.vision.barcode.common.Barcode
import com.google.mlkit.vision.common.InputImage
import org.json.JSONObject
import java.util.concurrent.Executors
import java.util.concurrent.atomic.AtomicBoolean

class MainActivity : TauriActivity() {
  private var webView: WebView? = null

  override fun onCreate(savedInstanceState: Bundle?) {
    enableEdgeToEdge()
    super.onCreate(savedInstanceState)
    // edge-to-edge režīmā logs tastatūras dēļ nesamazinās – atkāpi apakšā liekam paši
    ViewCompat.setOnApplyWindowInsetsListener(findViewById(android.R.id.content)) { v, insets ->
      val ime = insets.getInsets(WindowInsetsCompat.Type.ime()).bottom
      if (v.paddingBottom != ime) {
        v.setPadding(0, 0, 0, ime)
        webView?.evaluateJavascript("window.__npKb && window.__npKb(${ime > 0})", null)
      }
      // WebView tastatūru vairs neredz, citādi tas satura augstumu samazinātu otrreiz
      WindowInsetsCompat.Builder(insets).setInsets(WindowInsetsCompat.Type.ime(), Insets.NONE).build()
    }
  }

  override fun onWebViewCreate(webView: WebView) {
    super.onWebViewCreate(webView)
    this.webView = webView
    webView.addJavascriptInterface(Bridge(this), "NotePlusAndroid")
    // pēc spraudņu ielādes – pēdējais reģistrētais apstrādātājs ir pirmais rindā
    webView.post { onBackPressedDispatcher.addCallback(this, navCb) }
  }

  /** “Atpakaļ”: lemj app.js (__npBack) – aizver izvēlni / projektu; 'exit' (otrs spiediens sākumā) – programma aizveras */
  private val navCb = object : OnBackPressedCallback(true) {
    override fun handleOnBackPressed() {
      val wv = webView
      if (wv == null) { moveTaskToBack(true); return }
      wv.evaluateJavascript("window.__npBack ? window.__npBack() : 'exit'") { r ->
        if (r != null && r.contains("exit")) moveTaskToBack(true)
      }
    }
  }

  private fun applyBars(dark: Boolean, bg: String) {
    WindowCompat.getInsetsController(window, window.decorView).apply {
      isAppearanceLightStatusBars = !dark
      isAppearanceLightNavigationBars = !dark
    }
    try { window.decorView.setBackgroundColor(Color.parseColor(bg)) } catch (_: IllegalArgumentException) { }
  }

  /** JavaScript saskarne: lokālā tīkla atļauja (Android 17+) un QR skeneris */
  class Bridge(private val activity: MainActivity) {
    private val perm = "android.permission.ACCESS_LOCAL_NETWORK"
    private fun needed() = Build.VERSION.SDK_INT >= 37

    @JavascriptInterface
    fun hasLocalNetwork(): Boolean =
      !needed() || ContextCompat.checkSelfPermission(activity, perm) == PackageManager.PERMISSION_GRANTED

    @JavascriptInterface
    fun requestLocalNetwork() {
      if (!needed()) return
      activity.runOnUiThread { activity.requestPermissions(arrayOf(perm)) { } }
    }

    /** Statusa un navigācijas joslas ikonas pēc Note+ tēmas (enableEdgeToEdge ņem tikai sistēmas tēmu) */
    @JavascriptInterface
    fun setTheme(dark: Boolean, bg: String) { activity.runOnUiThread { activity.applyBars(dark, bg) } }

    /** Atver skeneri; rezultāts – window.__qrResult(teksts | null) */
    @JavascriptInterface
    fun scanQr() { activity.runOnUiThread { activity.openScanner() } }
  }

  /* ---------- QR skeneris (CameraX + iebūvētais ML Kit) ---------- */
  private var scanView: FrameLayout? = null
  private var cameraProvider: ProcessCameraProvider? = null
  private val analysisExec = Executors.newSingleThreadExecutor()
  private val backCb = object : OnBackPressedCallback(false) {
    override fun handleOnBackPressed() { closeScanner(null) }
  }

  @SuppressLint("UnsafeOptInUsageError")
  private fun openScanner() {
    if (scanView != null) return
    val root = findViewById<ViewGroup>(android.R.id.content)
    val box = FrameLayout(this).apply { setBackgroundColor(Color.BLACK); isClickable = true }
    val preview = PreviewView(this).apply { scaleType = PreviewView.ScaleType.FILL_CENTER }
    box.addView(preview, FrameLayout.LayoutParams(-1, -1))
    // rāmis vidū
    val d = resources.displayMetrics.density
    val frame = View(this).apply {
      background = GradientDrawable().apply { setStroke((3 * d).toInt(), Color.WHITE); cornerRadius = 18 * d }
    }
    box.addView(frame, FrameLayout.LayoutParams((260 * d).toInt(), (260 * d).toInt(), Gravity.CENTER))
    val close = TextView(this).apply {
      text = "✕"; textSize = 22f; setTextColor(Color.WHITE); gravity = Gravity.CENTER
      background = GradientDrawable().apply { shape = GradientDrawable.OVAL; setColor(0x66000000) }
      setOnClickListener { closeScanner(null) }
    }
    box.addView(close, FrameLayout.LayoutParams((52 * d).toInt(), (52 * d).toInt(), Gravity.BOTTOM or Gravity.CENTER_HORIZONTAL).apply { bottomMargin = (64 * d).toInt() })
    root.addView(box, ViewGroup.LayoutParams(-1, -1))
    scanView = box
    backCb.isEnabled = true
    onBackPressedDispatcher.addCallback(this, backCb)

    val done = AtomicBoolean(false)
    val scanner = BarcodeScanning.getClient(BarcodeScannerOptions.Builder().setBarcodeFormats(Barcode.FORMAT_QR_CODE).build())
    val future = ProcessCameraProvider.getInstance(this)
    future.addListener({
      try {
        val provider = future.get()
        cameraProvider = provider
        val sel = ResolutionSelector.Builder()
          .setResolutionStrategy(ResolutionStrategy(Size(1280, 720), ResolutionStrategy.FALLBACK_RULE_CLOSEST_HIGHER_THEN_LOWER))
          .build()
        val pv = Preview.Builder().setResolutionSelector(sel).build().also { it.surfaceProvider = preview.surfaceProvider }
        val analysis = ImageAnalysis.Builder()
          .setResolutionSelector(sel)
          .setBackpressureStrategy(ImageAnalysis.STRATEGY_KEEP_ONLY_LATEST)
          .build()
        var frames = 0
        analysis.setAnalyzer(analysisExec) { proxy ->
          val media = proxy.image
          if (media == null || done.get()) { proxy.close(); return@setAnalyzer }
          if (frames++ == 0) Log.i("NotePlusQR", "first frame ${proxy.width}x${proxy.height}")
          scanner.process(InputImage.fromMediaImage(media, proxy.imageInfo.rotationDegrees))
            .addOnSuccessListener { list ->
              val v = list.firstOrNull { !it.rawValue.isNullOrEmpty() }?.rawValue
              if (v != null && done.compareAndSet(false, true)) {
                Log.i("NotePlusQR", "decoded after $frames frames")
                runOnUiThread { box.performHapticFeedback(HapticFeedbackConstants.CONFIRM); closeScanner(v) }
              }
            }
            .addOnFailureListener { e -> Log.w("NotePlusQR", "decode failed: $e") }
            .addOnCompleteListener { proxy.close() }
        }
        provider.unbindAll()
        provider.bindToLifecycle(this, CameraSelector.DEFAULT_BACK_CAMERA, pv, analysis)
      } catch (e: Exception) {
        Log.e("NotePlusQR", "camera failed", e)
        closeScanner(null)
      }
    }, ContextCompat.getMainExecutor(this))
  }

  private fun closeScanner(result: String?) {
    val v = scanView ?: return
    scanView = null
    backCb.isEnabled = false
    backCb.remove()
    try { cameraProvider?.unbindAll() } catch (_: Exception) { }
    (v.parent as? ViewGroup)?.removeView(v)
    val arg = if (result == null) "null" else JSONObject.quote(result)
    webView?.evaluateJavascript("window.__qrResult && window.__qrResult($arg)", null)
  }
}
