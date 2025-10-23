// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@nuxt/ui"],
  css: ["~/assets/css/main.css"],
  nitro: {
    routeRules: {
      "/api/uploads/**": {
        body: {
          maxSize: "10mb",
        },
      },
    },
  },
});
