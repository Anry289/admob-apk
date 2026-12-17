(function () {
  const ADMOB_CONFIG = {
    bannerId: "ca-app-pub-3756356853207336/2258873260",
    interstitialId: "ca-app-pub-3756356853207336/2810225967",
    cooldownMs: 60000
  };

  let lastInterTime = 0;

  function isNative() {
    return Boolean(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  }

  function getAdMob() {
    return window.Capacitor && window.Capacitor.Plugins ? window.Capacitor.Plugins.AdMob : null;
  }

  async function initAdMob() {
    if (!isNative()) return;
    const AdMob = getAdMob();
    if (!AdMob) return;
    try {
      await AdMob.initialize({ initializeForTesting: false });
      await AdMob.showBanner({
        adId: ADMOB_CONFIG.bannerId,
        adSize: "ADAPTIVE_BANNER",
        position: "BOTTOM_CENTER",
        margin: 0,
        isTesting: ADMOB_CONFIG.bannerId.includes("3940256099942544")
      });
    } catch (e) {
      console.log("Banner info:", e);
    }
  }

  async function tampilkanInterstitialJeda() {
    if (!isNative()) return;
    const AdMob = getAdMob();
    if (!AdMob) return;

    const now = Date.now();
    if (now - lastInterTime < ADMOB_CONFIG.cooldownMs) return;

    try {
      await AdMob.prepareInterstitial({
        adId: ADMOB_CONFIG.interstitialId,
        isTesting: ADMOB_CONFIG.interstitialId.includes("3940256099942544")
      });
      await AdMob.showInterstitial();
      lastInterTime = Date.now();
    } catch (e) {
      console.log("Interstitial info:", e);
    }
  }

  window.AdMobApp = { tampilkanInterstitialJeda };
  document.addEventListener("DOMContentLoaded", initAdMob);
})();
