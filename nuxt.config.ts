export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  ssr: true,

  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || "https://api.ivybek.com",
      dictionaryType: process.env.NUXT_PUBLIC_DICTIONARY_TYPE || "MENTOR",
    },
  },

  app: {
    head: {
      title: "Ivybek-Teacher",
      meta: [{ name: "description", content: "Ivybek - students consulting" }],
    },
  },

  css: [
    "ant-design-vue/dist/antd.css",
    "@/assets/css/antd-overrides.css",
    "@/assets/css/main.css",
  ],

  modules: ["@nuxt/fonts", "nuxt-icon", "@nuxt/image"],

  fonts: {
    provider: "google",
    defaults: {
      weights: [400, 500, 600, 700],
      styles: ["normal", "italic"],
      subsets: ["latin", "cyrillic"],
    },
    families: [{ name: "Inter", provider: "none" }],
  },
});
