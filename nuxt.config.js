import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

import _API_ADDRESS, { _APP_NAME, _WEBSITE_ADDRESS, server } from "./config.js";

const packageJson = JSON.parse(
  readFileSync(join(__dirname, "./package.json"), "utf-8")
);

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: false,
  compatibilityDate: "2024-01-01",

  app: {
    head: {
      titleTemplate: `${_APP_NAME} - %s`,
      title: "Dashboard",
      htmlAttrs: {
        lang: "en",
      },
      meta: [
        { name: "apple-mobile-web-app-capable", content: "yes" },
        { name: "apple-mobile-web-app-status-bar-style", content: "black" },
        { name: "apple-mobile-web-app-title", content: _APP_NAME },
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { hid: "description", name: "description", content: "" },
        { name: "format-detection", content: "telephone=no" },
        { name: "msapplication-TileColor", content: "#9f00a7" },
        { name: "theme-color", content: "#9fd3a7" },
      ],
      link: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap",
        },
        { rel: "shortcut icon", href: "/images/favicon.png" },
        { rel: "preconnect", href: _WEBSITE_ADDRESS },
        { rel: "dns-prefetch", href: _WEBSITE_ADDRESS },
        // Mapbox CSS
        {
          rel: "stylesheet",
          href: "https://api.mapbox.com/mapbox-gl-js/v2.15.0/mapbox-gl.css",
        },
        // Mapbox Geocoder CSS
        {
          rel: "stylesheet",
          href: "https://api.mapbox.com/mapbox-gl-js/plugins/mapbox-gl-geocoder/v5.0.0/mapbox-gl-geocoder.css",
        },
      ],
      script: [
        {
          src: `${_WEBSITE_ADDRESS}/js/jquery-3.7.0.min.js`,
          type: "text/javascript",
          defer: true,
        },
        {
          src: `${_WEBSITE_ADDRESS}/js/bootstrap.bundle.min.js`,
          type: "text/javascript",
          defer: true,
        },
        // Mapbox GL JS from CDN
        {
          src: "https://api.mapbox.com/mapbox-gl-js/v2.15.0/mapbox-gl.js",
          type: "text/javascript",
          defer: true,
        },
        // Mapbox Geocoder from CDN
        {
          src: "https://api.mapbox.com/mapbox-gl-js/plugins/mapbox-gl-geocoder/v5.0.0/mapbox-gl-geocoder.min.js",
          type: "text/javascript",
          defer: true,
        },
      ],
    },
  },

  devServer: server,

  runtimeConfig: {
    public: {
      version: packageJson.version,
      apiAddress: _API_ADDRESS,
      websiteAddress: _WEBSITE_ADDRESS,
      appName: _APP_NAME,
    },
  },

  css: [
    "~/assets/css/font-awesome.min.css",
    "~/assets/css/page.css",
    "~/assets/css/bootstrap.min.css",
    "~/assets/css/style.css",
    "~/assets/css/mapbox.css",
    "~/assets/css/login-pages-css.css",
    "vuetify/styles",
  ],

  plugins: [
    "~/plugins/image-helper.client.js",
    "~/plugins/axios.client.js",
    "~/plugins/time-ago.client.js",
    "~/plugins/main.client.js",
    "~/plugins/mapbox.client.js",
    "~/plugins/lodash.client.js",
    "~/plugins/ant-design-vue.client.js",
  ],

  components: [
    {
      path: "~/components",
      pathPrefix: false,
    },
  ],

  modules: [
    "@pinia/nuxt",
    "vuetify/nuxt",
  ],

  vuetify: {
    theme: {
      defaultTheme: "light",
      themes: {
        light: {
          colors: {
            primary: "#000000",
            black: "#000000",
            yellow: "#ffe600",
            success: "#0c8c61",
            accent: "#4f4f4f",
            gray: "#8d8d8d",
            background: "#787878",
            blue: "#0066FF",
          },
        },
        dark: {
          colors: {
            primary: "#3FC1C9",
          },
        },
      },
    },
  },

  vite: {
    define: {
      "process.env.DEBUG": false,
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@import "@/assets/css/variables.scss";',
        },
      },
    },
    server: {
      fs: {
        strict: false,
      },
    },
  },
});
