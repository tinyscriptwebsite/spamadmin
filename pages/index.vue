<template>
  <div>
    <div class="login-holder">
      <img
        src="/images/logo.webp"
        width="161"
        height="26"
        alt="SpamFolder"
        class="d-block mw-100 h-auto mx-auto"
      />
      <h1 class="login-title-1 text-center">Login</h1>
      <form ref="form" class="px-4" @submit.prevent="login()">
        <div class="form-group d-flex login-group-1 mb-3">
          <input
            v-model="userName"
            required
            type="text"
            placeholder="Please enter your userName"
            class="login-input-1"
          />
        </div>
        <div class="form-group mb-3">
          <input
            v-model="password"
            required
            type="password"
            placeholder="please enter your password"
            class="form-control shadow-none"
          />
        </div>
        <v-btn
          block
          :loading="loading"
          class="my-4 primary"
          large
          dark
          color="blue"
          type="submit"
        >
          Login
        </v-btn>
        <nuxt-link to="/forgot-password" class="cta-link-1 mx-auto d-table">Forget Password?</nuxt-link>
      </form>
    </div>
  </div>
</template>

<script>
import { mdiEyeOffOutline, mdiEyeOutline } from "@mdi/js";
export default {
  layout: "sing",
  head: {
    link: [
      {
        rel: "stylesheet",
        href: require('@/assets/css/login-pages-css.css'),
      },
    ],
  },
  data() {
    return {
      mdiEyeOffOutline,
      mdiEyeOutline,
      valid: false,
      userName: "",
      password: "",
      isPasswordVisible: false,
      rules: [(v) => !!v || "Required"],
      loading: false,
    };
  },
  methods: {
    async login() {
      // this.$refs.form.validate();
      // if (this.valid) {
      this.loading = true;
      this.$auth
        .loginWith("local", {
          data: {
            userName: this.userName,
            password: this.password,
          },
        })
        .then(async (response) => {
          this.loading = false;
          if (response.data.status) {
            this.$router.push("/dashboard");
          } else if (response.data.message)
            this.$root.Notification.error(response.data.message);
        })
        .catch(async (e) => {
          this.loading = false;
          this.$root.Notification.error("Error in Login");
          if (e.response.data.message)
            return this.$root.Notification.error(e.response.data.message);
        });
      // }
    },
  },
};
</script>
