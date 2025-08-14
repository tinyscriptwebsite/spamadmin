import { readFileSync } from "fs";
import _API_ADDRESS, {
  _APP_NAME,
  _WEBSITE_ADDRESS,
  googleAPIKey,
  server,
} from "./utils/constants";

const packageJson = JSON.parse(readFileSync("./package.json", "utf-8"));

export default {
  ssr: false,
  target: "static",
  server,
  publicRuntimeConfig: {
    version: packageJson.version,
  },
  loadingIndicator: {
    name: "~/loading.html",
    color: "blue",
    background: "#101010",
  },
  loading: {
    color: '#3B8070',
    height: '2px',
    continuous: true,
    duration: 2000,
    throttle: 200
  },
  // Global page headers: https://go.nuxtjs.dev/config-head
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
    ],
    script: [
      {
        src: `https://maps.googleapis.com/maps/api/js?key=${googleAPIKey}&libraries=places,visualization`,
        type: "text/javascript",
        async: true,
        loading: "lazy",
        defer: true,
      },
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
      // {
      //   src: `${_WEBSITE_ADDRESS}/js/custom.js`,
      //   type: "text/javascript",
      //   defer: true,
      // },
      {
        src: `${_WEBSITE_ADDRESS}/js/moment.min.js`,
        type: "text/javascript",
        defer: true,
      },
      // {
      //   src: `${_WEBSITE_ADDRESS}/js/daterangepicker.js`,
      //   type: "text/javascript",
      //   defer: true,
      // },
      // {
      //   src: `${_WEBSITE_ADDRESS}/js/apexcharts.min.js`,
      //   type: "text/javascript",
      //   defer: true,
      // },
      // {
      //   src: `${_WEBSITE_ADDRESS}/js/select2.min.js`,
      //   type: "text/javascript",
      //   defer: true,
      // },
      // {
      //   src: `${_WEBSITE_ADDRESS}/js/smooth-scrollbar.js`,
      //   type: "text/javascript",
      //   defer: true,
      // },
    ],
  },
  // Global CSS: https://go.nuxtjs.dev/config-css
  layoutTransition: "my-layouts",

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [
    "~/plugins/time-ago",
    "~/plugins/main",
    "~/plugins/google-maps.js",
    "~/plugins/lodash.js",
    // { src: "@/plugins/jquery-daterangepicker.js", mode: "client" },
  ],
  css: [
    // "~/assets/css/select2.min.css",
    "~/assets/css/font-awesome.min.css",
    "~/assets/css/page.css",
    "~/assets/css/bootstrap.min.css",
    "~/assets/css/style.css",
  ],
  // Auto import components: https://go.nuxtjs.dev/config-components
  components: {
    dirs: [
      '~/components',
      {
        path: '~/components',
        pattern: '**/*.vue',
        ignore: ['**/index.vue']
      }
    ]
  },

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
    // https://go.nuxtjs.dev/vuetify
    "@nuxtjs/vuetify",
  ],

  router: {
    middleware: ["auth"],
  },

  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    "@nuxtjs/axios",
    "@nuxtjs/auth-next",
    "@nuxtjs/firebase",
    "nuxt-socket-io",
  ],

  firebase: {
    config: {
      apiKey: "AIzaSyBiz6hUASEyTwLfZeC6SFDg7tCurhWbbxw",
      authDomain: "metaverse-db66a.firebaseapp.com",
      projectId: "metaverse-db66a",
      storageBucket: "metaverse-db66a.firebasestorage.app",
      messagingSenderId: "784329852177",
      appId: "1:784329852177:web:a976ba21e67970cec338b0",
      measurementId: "G-KXZ1GBPM77",
    },
    services: {
      messaging: {
        createServiceWorker: true,
      },
    },
  },

  auth: {
    cookie: {
      prefix: "spam.",
      options: {
        path: "/",
      },
    },
    strategies: {
      local: {
        scheme: "refresh",
        user: {
          property: "",
        },
        refreshToken: {
          property: "refresh_token",
          data: "refresh_token",
          maxAge: 60 * 60 * 24 * 10,
          url: `${_API_ADDRESS}/api/v1/authentication/refresh`,
          method: "post",
        },
        endpoints: {
          login: {
            url: `${_API_ADDRESS}/api/v1/authentication/administrator/login`,
            method: "post",
            propertyName: "token",
          },
          logout: {
            url: `${_API_ADDRESS}/api/v1/authentication/logout`,
            method: "get",
          },
          user: {
            url: `${_API_ADDRESS}/api/v1/authentication/administrator/me`,
            method: "get",
            propertyName: "data",
          },
          refresh: {
            url: `${_API_ADDRESS}/api/v1/authentication/refresh`,
            method: "post",
          },
        },
      },
    },
    redirect: {
      login: "/",
      logout: "/",
      callback: "/",
      home: "/dashboard",
    },
  },

  // Axios module configuration: https://go.nuxtjs.dev/config-axios
  axios: {
    // Workaround to avoid enforcing hard-coded localhost:3000: https://github.com/nuxt-community/axios-module/issues/308
    baseURL: _API_ADDRESS,
  },
  // Socket:
  io: {
    server: {
      cors: {
        credentials: true,
        origin: [_API_ADDRESS],
      },
    },
    warnings: false,
    sockets: [
      {
        name: "/",
        url: _API_ADDRESS,
        default: true,
      },
    ],
  },

  // Vuetify module configuration: https://go.nuxtjs.dev/config-vuetify
  vuetify: {
    customVariables: ["@/assets/css/variables.scss"],
    treeShake: true,
    rtl: false,
    options: {
      themeCache: {
        get: (key) => localStorage.getItem(key),
        set: (key, value) => localStorage.setItem(key, value),
      },
    },
    theme: {
      dark: false,
      themes: {
        light: {
          primary: "#0066FF",
          black: "#021e14",
          yellow: "#ffe600",
          success: "#0c8c61",
          accent: "#4f4f4f",
          gray: "#8d8d8d",
          background: "#787878",
          blue: "#0066FF",
        },
        dark: {
          primary: "#3FC1C9",
        },
      },
    },
  },

  build: {
    // Vite ≥4 (Rollup ≥3) uses ES2020 as compiler target by default
    // Therefore Vite-≥4-built outputs should be transpiled in webpack 4
    transpile: [],
    extend(config) {
      // Getting webpack to recognize the `.mjs` file
      config.module.rules.push({
        test: /\.mjs$/,
        include: /node_modules/,
        type: "javascript/auto",
      });
    },
    // Lazy loading optimization
    optimization: {
      splitChunks: {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            chunks: 'all',
            priority: 10
          },
          common: {
            name: 'common',
            minChunks: 2,
            chunks: 'all',
            priority: 5
          }
        }
      }
    }
  },
};
