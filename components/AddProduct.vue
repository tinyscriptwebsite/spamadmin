<template>
  <v-dialog v-model="dialog" max-width="350">
    <template v-slot:activator="{ on, attrs }">
      <a
        v-bind="attrs"
        v-on="on"
        class="btn-blue-1 text-decoration-none d-table ms-auto w-100 text-center white--text mt-1"
        ><i class="fas fa-plus me-1"></i> Add New
      </a>
    </template>
    <v-card class="pa-4">
      <v-card-title class="font-weight-bold">Add New product</v-card-title>
      <v-form v-model="valid" ref="addProduct" @submit.prevent="submit" class="pa-4">
        <v-text-field
          label="Name"
          :rules="required"
          outlined
          class="rounded-lg mt-5"
          v-model="body.name"
        ></v-text-field>
        <v-textarea
          v-model="body.description"
          class="rounded-lg"
          placeholder="description"
          rows="5"
          :rules="required"
          outlined
        ></v-textarea>
        <v-btn
          depressed
          x-large
          rounded
          class="rounded-lg"
          block
          color="primary"
          :loading="loading"
          type="'submit"
          >submit</v-btn
        >
      </v-form>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  data() {
    return {
      loading: false,
      dialog: false,
      valid: false,
      required: [(v) => !!v || "Required"],
      body: {
        name: "",
        description: "",
      },
    };
  },
  methods: {
    submit() {
      this.$refs.addProduct.validate();
      if (!this.valid) return;
      this.loading = true;
      this.$axios({
        url: `/api/v1/product`,
        method: "post",
        data: this.body,
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.dialog = false;
            this.$emit("update");
            // location.reload();
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          this.loading = false;
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
          else {
            this.dialog = false;
          }
        });
    },
  },
};
</script>

<style></style>
