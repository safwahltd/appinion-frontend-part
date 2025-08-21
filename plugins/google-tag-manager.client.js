export default defineNuxtPlugin((nuxtApp) => {
  // console.log("🔌 Google Tag Manager plugin loading...");

  const runtimeConfig = useRuntimeConfig();
  const gtmId = runtimeConfig.public.googleAnalyticsId; // Using existing env var for GTM ID

  // Only load GTM scripts if ID is set, but always provide tracking function for dev testing
  if (gtmId) {
    // Check user consent
    // const hasConsent = localStorage.getItem("ga_consent") === "true";

    // if (!hasConsent) {
    //   console.log("Google Tag Manager is disabled until user consents.");
    //   return;
    // }

    // Google Tag Manager script - inject into head
    const gtmScript = document.createElement("script");
    gtmScript.innerHTML = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`;
    document.head.insertBefore(gtmScript, document.head.firstChild);

    // Google Tag Manager noscript - inject into body
    const noscriptIframe = document.createElement("noscript");
    noscriptIframe.innerHTML = `<iframe src="https://www.googletagmanager.com/ns.html?id=${gtmId}"
height="0" width="0" style="display:none;visibility:hidden"></iframe>`;
    document.body.insertBefore(noscriptIframe, document.body.firstChild);
  } else if (import.meta.dev) {
    console.warn("Google Tag Manager ID not set - running in dev testing mode");
  }

  // Initialize dataLayer if not already present
  window.dataLayer = window.dataLayer || [];

  // Create a safe tracking function for GTM events
  const trackEvent = (eventName, eventParams) => {
    // E-commerce events that should be wrapped in ecommerce parameter per GA4 recommendations
    const ecommerceEvents = [
      "add_to_cart",
      "remove_from_cart",
      "view_cart",
      "begin_checkout",
      "purchase",
      "view_item",
      "view_item_list",
      "add_to_wishlist",
      "select_item",
      "view_promotion",
      "select_promotion",
      "add_payment_info",
      "add_shipping_info",
      "refund",
    ];

    let dataLayerEvent = {
      event: eventName,
    };

    if (ecommerceEvents.includes(eventName)) {
      // Wrap e-commerce events in ecommerce parameter as per GA4 recommendations
      dataLayerEvent.ecommerce = { ...eventParams };
    } else {
      // Non-ecommerce events use flat structure
      dataLayerEvent = { ...dataLayerEvent, ...eventParams };
    }

    // Always log in development mode for testing, regardless of GTM ID
    // if (import.meta.dev) {
    //   console.log(
    //     `🔍 GTM Event (${gtmId ? "GTM Ready" : "Dev Mode - No GTM ID"}):`,
    //     {
    //       eventName,
    //       originalParams: eventParams,
    //       finalDataLayerEvent: dataLayerEvent,
    //       willSendToGTM: !!(gtmId && window.dataLayer),
    //     },
    //   );
    // }

    // Only send to GTM if ID is set and dataLayer exists
    if (gtmId && window.dataLayer) {
      window.dataLayer.push(dataLayerEvent);
    } else if (!gtmId && import.meta.dev) {
      // In dev mode without GTM ID, still show what would be sent
      console.log("📋 DataLayer would receive:", dataLayerEvent);
    }
  };

  // Track page views
  const router = useRouter();
  router.afterEach((to) => {
    trackEvent("page_view", { page_path: to.fullPath });
  });

  // Always provide the tracking function, even if GTM is not configured
  nuxtApp.provide("gtag", trackEvent);
  // console.log("$gtag function provided to nuxtApp");
});
