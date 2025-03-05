import colors from "vuetify/lib/util/colors";

const _API_ADDRESS = "http://localhost:7010";
const _WEBSITE_ADDRESS = "http://localhost:4555";
// const _API_ADDRESS = "http://api.spamadmin.cloud";
// const _WEBSITE_ADDRESS = "http://localhost:4555";
const _APP_NAME = "SPAM FOLDER";

export default {
  ssr: false,
  target: "static",
  server: {
    port: 4555,
  },

  loading: {
    color: "blue",
    failedColor: "black",
    rtl: true,
    continuous: true,
    duration: 3000,
  },

  loadingIndicator: {
    name: "~/loading.html",
    color: "blue",
    background: "#101010",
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
      {
        rel: "stylesheet",
        href: "https://unpkg.com/dropzone@5/dist/min/dropzone.min.css",
      },
    ],
    script: [
      {
        src: "https://unpkg.com/dropzone@5/dist/min/dropzone.min.js",
        type: "text/javascript",
        defer: true,
      },
      // {
      //   src: "https://maps.googleapis.com/maps/api/js?key=AIzaSyBexXVXQ0Y0FKNo8bxql4epvWZ20e4onWQ",
      //   type: "text/javascript",
      //   defer: true,
      // },
      {
        src: "http://localhost:4555/js/jquery-3.7.0.min.js",
        type: "text/javascript",
        defer: true,
      },
      {
        src: "http://localhost:4555/js/bootstrap.bundle.min.js",
        type: "text/javascript",
        defer: true,
      },

      {
        src: "http://localhost:4555/js/apexcharts.min.js",
        type: "text/javascript",
        defer: true,
      },
      {
        src: "http://localhost:4555/js/dataTables.js",
        type: "text/javascript",
        defer: true,
      },
      {
        src: "http://localhost:4555/js/dataTables.responsive.js",
        type: "text/javascript",
        defer: true,
      },
      {
        src: "http://localhost:4555/js/moment.min.js",
        type: "text/javascript",
        defer: true,
      },
      {
        src: "http://localhost:4555/js/daterangepicker.js",
        type: "text/javascript",
        defer: true,
      },
      {
        src: "http://localhost:4555/js/responsive.dataTables.js",
        type: "text/javascript",
        defer: true,
      },
      {
        src: "http://localhost:4555/js/select2.min.js",
        type: "text/javascript",
        defer: true,
      },
      {
        type: "text/javascript",
        defer: true,
        src: "https://cdn.datatables.net/2.1.7/js/dataTables.js",
      },
      {
        type: "text/javascript",
        defer: true,
        src: "https://cdn.datatables.net/responsive/3.0.3/js/dataTables.responsive.js",
      },
      {
        type: "text/javascript",
        defer: true,
        src: "https://cdn.datatables.net/responsive/3.0.3/js/responsive.dataTables.js",
      },
      {
        src: "http://localhost:4555/js/custom.js",
        type: "text/javascript",
        defer: true,
      },
    ],
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: [
    "@/assets/css/apexcharts.css",
    "@/assets/css/dataTables.dataTables.css",
    "@/assets/css/responsive.dataTables.css",
    "@/assets/css/select2.min.css",
    "@/assets/css/daterangepicker.css",
    "@/assets/css/bootstrap.min.css",
    "@/assets/css/font-awesome.min.css",
    "@/assets/css/style.css",
    "@/assets/css/webkit.css",
  ],

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [
    "@/plugins/time-ago",
    "@/plugins/main",
    { src: "@/plugins/jquery-daterangepicker.js", mode: "client" },
  ],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: true,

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
      apiKey: "AIzaSyC31nGpVRtB9jfs7CLhJnT9zcG1y3UOBFQ",
      authDomain: "metaverse-eabfe.firebaseapp.com",
      projectId: "metaverse-eabfe",
      storageBucket: "metaverse-eabfe.firebasestorage.app",
      messagingSenderId: "12055921712",
      appId: "1:12055921712:web:870d65b0669297cb4559f5",
      measurementId: "G-B7WDDF8F6P",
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
            url: `${_API_ADDRESS}/api/v1/authentication/login`,
            method: "post",
            propertyName: "token",
          },
          logout: {
            url: `${_API_ADDRESS}/api/v1/authentication/logout`,
            method: "get",
          },
          user: {
            url: `${_API_ADDRESS}/api/v1/authentication/me`,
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
          primary: colors.blue.accent1,
          black: "#021e14",
          yellow: "#ffe600",
          success: "#0c8c61",
          accent: "#4f4f4f",
          gray: "#8d8d8d",
          background: "#787878",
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
  },
};
