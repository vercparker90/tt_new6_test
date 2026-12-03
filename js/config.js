/* ============================================================================
   SINGLE SOURCE OF TRUTH — change links and tracking only here.
   ----------------------------------------------------------------------------
   All landing CTAs lead to downloadPage; the button on get.html downloads apkUrl.
   ========================================================================== */

window.APP_CONFIG = {

  /* Direct APK file URL. Placeholder until the real file is supplied. */
  apkUrl: "https://buckeyearcherysolutions.com/TT_Web_23-10/app_get_c4e8.php",

  /* Landing CTAs open this page. Use "" to send them straight to apkUrl. */
  downloadPage: "get.html",

  /* Add utm_* + fbclid to the APK URL itself (like sport-tv-it). */
  tagApkUrl: true,

  /* Meta Pixel ID: fallback when the URL has no ?id=... */
  fbPixelId: "",

  /* ?id=1136721175741481 selects the pixel without editing this file.
     Optional allow-list: [] = accept any valid numeric ID. */
  dynamicPixel: true,
  allowedPixelIds: [],

  /* App facts shown in the get.html card and button note. */
  appVersion: "1.7.3",
  appSize: "8.31 MB",
  minAndroid: "Android 11+",

  /* Conversion event sent only from the APK button on get.html. */
  leadEvent: {
    name: "Lead",
    params: {
      content_name: "Mobile App — APK Download",
      content_category: "mobile_app",
      content_type: "product"
    },
    value: 0,
    currency: "EUR",
    addToCart: false
  },

  /* onLanding is deliberately OFF: the landing only navigates, so one Lead
     is counted for the actual APK click on get.html. */
  leadTracking: {
    onLanding: false,
    onDownloadPage: true,
    sendUtm: true
  },

  /* Facebook / Instagram webview handling. */
  inAppFallback: true,
  inAppBrowserPackage: "",

  openInNewTab: false,
  headerCta: true
};
