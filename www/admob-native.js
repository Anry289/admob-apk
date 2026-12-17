(function () {
  const TEST_BANNER_ID = "ca-app-pub-3940256099942544/9214589741";
  const TEST_INTERSTITIAL_ID = "ca-app-pub-3940256099942544/1033173712";

  function isNativeApk() {
    return Boolean(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  }

  function getAdMobPlugin() {
    return window.Capacitor && window.Capacitor.Plugins ? window.Capacitor.Plugins.AdMob : null;
  }

  async function initAdMobNative() {
    if (!isNativeApk()) return false;
    const AdMob = getAdMobPlugin();
    if (!AdMob) return false;

    try {
      await AdMob.initialize({
        initializeForTesting: true
      });
      return true;
    } catch (e) {
      console.error("Gagal init AdMob:", e);
      return false;
    }
  }

  async function tampilkanBannerAsli(unitId) {
    const adId = (unitId || "").trim() || TEST_BANNER_ID;
    const AdMob = getAdMobPlugin();
    if (!isNativeApk() || !AdMob) {
      alert("Mode Browser: Banner asli hanya jalan setelah dibuild jadi APK!");
      return false;
    }
    try {
      await initAdMobNative();
      await AdMob.showBanner({
        adId: adId,
        adSize: "ADAPTIVE_BANNER",
        position: "BOTTOM_CENTER",
        margin: 0,
        isTesting: adId.includes("3940256099942544")
      });
      return true;
    } catch (e) {
      alert("Gagal muat banner: " + (e.message || e));
      return false;
    }
  }

  async function tampilkanInterstitialAsli(unitId) {
    const adId = (unitId || "").trim() || TEST_INTERSTITIAL_ID;
    const AdMob = getAdMobPlugin();
    if (!isNativeApk() || !AdMob) {
      alert("Mode Browser: Interstitial asli hanya jalan setelah dibuild jadi APK!");
      return false;
    }
    try {
      await initAdMobNative();
      await AdMob.prepareInterstitial({
        adId: adId,
        isTesting: adId.includes("3940256099942544")
      });
      await AdMob.showInterstitial();
      return true;
    } catch (e) {
      alert("Gagal muat interstitial: " + (e.message || e));
      return false;
    }
  }

  window.AdMobNativeBridge = {
    isNativeApk,
    initAdMobNative,
    tampilkanBannerAsli,
    tampilkanInterstitialAsli
  };

  // Otomatis inisialisasi & tampilkan banner saat APK dibuka
  document.addEventListener("DOMContentLoaded", async () => {
    if (isNativeApk()) {
      const savedBanner = localStorage.getItem("admob_banner_id") || TEST_BANNER_ID;
      await tampilkanBannerAsli(savedBanner);
    }
  });
})();
