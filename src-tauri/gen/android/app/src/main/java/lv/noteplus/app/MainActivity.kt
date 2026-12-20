package lv.noteplus.app

import android.content.pm.PackageManager
import android.os.Build
import android.os.Bundle
import android.webkit.JavascriptInterface
import android.webkit.WebView
import androidx.activity.enableEdgeToEdge
import androidx.core.content.ContextCompat

class MainActivity : TauriActivity() {
  override fun onCreate(savedInstanceState: Bundle?) {
    enableEdgeToEdge()
    super.onCreate(savedInstanceState)
  }

  override fun onWebViewCreate(webView: WebView) {
    super.onWebViewCreate(webView)
    webView.addJavascriptInterface(LocalNetwork(this), "NotePlusAndroid")
  }

  /** Android 17+: atļauja “Piekļuve lokālajam tīklam” – bez tās savienojums ar datoru tiek klusi bloķēts */
  class LocalNetwork(private val activity: MainActivity) {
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
  }
}
