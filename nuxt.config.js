// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
  app: {
    rootId: "rootId",
  },
  compatibilityDate: "2024-04-03",
  devtools: { enabled: true },
  modules: [
    "@nuxtjs/google-fonts",
    "@nuxtjs/tailwindcss",
    "nuxt-icons",
    "nuxt-swiper",
    "nuxt-auth-utils",
    "nuxt-lodash",
    // [
    //   "nuxt-csurf",
    //   {
    //     https: false,
    //     cookieKey: "",
    //     cookie: {
    //       path: "/",
    //       httpOnly: true,
    //       sameSite: "strict",
    //     },
    //     methodsToProtect: ["POST", "PUT", "PATCH"],
    //     encryptAlgorithm: "aes-256-cbc", // by default 'aes-256-cbc' (node), 'AES-CBC' (serverless)
    //     addCsrfTokenToEventCtx: true, // default false, to run useCsrfFetch on server set it to true
    //     headerName: "csrf-token", // the header where the csrf token is stored
    //   },
    // ],
    [
      "@vee-validate/nuxt",
      {
        // disable or enable auto imports
        autoImports: true,
        // Use different names for components
        componentNames: {
          Form: "VeeForm",
          Field: "VeeField",
          FieldArray: "VeeFieldArray",
          ErrorMessage: "VeeErrorMessage",
        },
      },
    ],
    [
      "@stefanobartoletti/nuxt-social-share",
      {
        baseUrl: process.env.NUXT_PUBLIC_APP_URL,
      },
    ],
    "@nuxtjs/i18n",
    "@nuxt/eslint",
    "@nuxt/image",
    "@nuxtjs/seo",
  ],
  googleFonts: {
    families: {
      Inter: "100..900",
      "Noto Serif Bengali": "100..900",
    },
  },
  image: {
    formats: ["avif", "webp"],
    provider: process.env.NUXT_IMAGE_PROVIDER,
    domains: process.env.NUXT_IMAGE_DOMAINS?.split(",") ?? [], // Add your CDN domain here
  },
  imports: {
    presets: [
      {
        from: "tailwind-merge",
        imports: ["twMerge"],
      },
    ],
  },
  runtimeConfig: {
    SSL_PAYMENT_STORE_ID: process.env.SSL_PAYMENT_STORE_ID,
    SSL_PAYMENT_STORE_PASSWD: process.env.SSL_PAYMENT_STORE_PASSWD,
    SSL_PAYMENT_STORE_IS_LIVE: process.env.SSL_PAYMENT_STORE_IS_LIVE,
    public: {
      appUrl: process.env.NUXT_PUBLIC_APP_URL,
      apiUrl: process.env.NUXT_PUBLIC_API_URL,
      enableProxy: process.env.NUXT_PUBLIC_ENABLE_PROXY || "false",

      productShortcode: "__products__",
      resendOtpMin: process.env.NUXT_PUBLIC_RESEND_OTP_MIN || "1",
      facebookPixelId: process.env.NUXT_PUBLIC_FACEBOOK_PIXEL_ID,
      googleAnalyticsId: process.env.NUXT_PUBLIC_GOOGLE_ANALYTICS_ID,
    },
    session: {
      maxAge: 60 * 60 * 24 * 7, // 1 week in seconds
      cookie: {
        httpOnly:
          process.env.NUXT_PUBLIC_COOKIE_HTTP_ONLY === "true" ||
          process.env.NUXT_PUBLIC_COOKIE_HTTP_ONLY === true,
        secure:
          process.env.NUXT_PUBLIC_COOKIE_SECURE === "true" ||
          process.env.NUXT_PUBLIC_COOKIE_SECURE === true,
        sameSite: "lax",
      },
    },
  },
  i18n: {
    strategy: "no_prefix",
    baseUrl: process.env.NUXT_PUBLIC_APP_URL,
    locales: [
      {
        code: "en",
        language: "en-US",
      },
      {
        code: "bn",
        language: "bn-BD",
      },
    ],
  },
  site: {
    url: process.env.NUXT_PUBLIC_APP_URL,
    name: process.env.NUXT_SITE_NAME,
    indexable: process.env.NUXT_SITE_INDEXABLE ? true : false,
  },
  sitemap: {
    i18n: true,
    redirectToCanonicalSiteUrl: true,
    sources: ["/api/__sitemap__/urls"],
    exclude: [
      "/order-online-payment",
      "/dashboard",
      "/profile",
      "/wishlist",
      "/reviews",
      "/product-request",
      "/addresses",
    ],
  },
  schemaOrg: {
    identity: {
      type: `${process.env.NUXT_SCHEMA_ORG_IDENTITY_TYPE}`,
      name: `${process.env.NUXT_COMPANY_NAME}`,
      url: `${process.env.NUXT_PUBLIC_APP_URL}`,
      logo: `${process.env.NUXT_PUBLIC_APP_URL}/safwahmart-logo.svg`,
    },
  },
  ogImage: {
    enabled: false,
  },
});
