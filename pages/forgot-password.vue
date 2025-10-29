<template>
  <v-card
    max-height="450"
    style="padding: 2rem; border-radius: 1rem"
    outlined
    flat
    rounded="xl"
    class="d-flex align-center justify-center flex-column pa-4 py-10"
  >
    <img
      src="/images/logo.webp"
      width="161"
      height="26"
      alt="SpamFolder"
      class="d-block mw-100 h-auto mx-auto"
    />
    <h1 class="login-title-1 text-center mb-3">Forget Password?</h1>
    <p class="mb-3 text-center login-text-1">
      Please enter your userName below to request new credentials
    </p>
    <form @submit.prevent="submitForm()">
      <div class="form-group d-flex login-group-1 mb-3">
        <input
          v-model="body.userName"
          type="text"
          required
          placeholder="****"
          class="login-input-1"
        />
      </div>
      <v-btn
        dark
        :loading="loading"
        class="cta-1 w-100 mb-3"
        type="submit"
        large
        depressed
        >Request New Credentials</v-btn
      >
      <nuxt-link to="/" class="blue--text font-weight-bold mx-auto d-table"
        >Remember Password?</nuxt-link
      >
    </form>
  </v-card>
</template>

<script>
export default {
  auth: false,
  layout: "sing",
  data() {
    return {
      loading: false,
      body: {
        userName: "",
      },
    };
  },
  methods: {
    submitForm() {
      this.loading = true;
      this.$axios({
        url: "/api/v1/authentication/forgot-password",
        method: "POST",
        data: this.body,
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.$root.Notification.success(
              "Forgot password has been Submitted."
            );
          } else if (response.data.message)
            this.$root.Notification.error(response.data.message);
        })
        .catch((err) => {
          this.loading = false;
          // this.$root.Notification.error("Error in Login");
          if (err.response)
            if (err?.response?.data?.message)
              return this.$root.Notification.error(err.response.data.message);
        });
    },
  },
};
</script>
