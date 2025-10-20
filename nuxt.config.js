module.exports = {
  mode: "spa",
  /*
   ** Headers of the page
   */
  server: {
    port: process.env.PORT || 30002,
    host: '0.0.0.0'
  },
  head: {
    title: "Profits Estimation",
    meta: [
      { charset: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
    ],
    link: [
      { rel: "icon", type: "image/x-icon", href: "/favicon.png" },
      { rel: 'stylesheet', type: 'text/css', href: 'https://cdn.jsdelivr.net/npm/vuetify@2.x/dist/vuetify.min.css' },
    ]
  },
  css: ["~assets/scss/coreui.scss"],
  /*
   ** Customize the progress bar color
   */
  loading: { color: "#3B8070" },

  buildModules: [
    "@nuxtjs/vuetify",
  ],
  /*
   ** Build configuration
   */
  build: {
    /*
     ** Run ESLint on save
     */
    extend(config, { isDev, isClient }) {
      if (isDev && isClient) {
        config.module.rules.push({
          enforce: "pre",
          test: /\.(js|vue)$/,
          loader: "eslint-loader",
          exclude: /(node_modules)/
        });
      }
    }
  },
  axios: {
    baseURL: process.env.API_URL || "http://10.0.116.39:7070/api/"
  },
  auth: {
    redirect: {
      callback: "/dashboard" //after login call back to dashboard
    },
    strategies: {
      local: {
        endpoints: {
          login: {
            url: "/auth/login",
            method: "post",
            propertyName: "data.token"
          },
          logout: { url: "/auth/logout", method: "post" },
          user: { url: "/auth/user", method: "get", propertyName: "" }
        }
      }
    }
  },

  router: {
    middleware: ["auth"]
  },
  modules: [
    "@nuxtjs/axios",
    "@nuxtjs/auth",
    "@nuxtjs/pwa",
    "@nuxtjs/toast",
    ["bootstrap-vue/nuxt", { css: false }]
  ]
};
