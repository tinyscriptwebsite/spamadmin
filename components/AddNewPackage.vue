<template>
  <v-dialog v-model="dialog" max-width="350">
    <template v-slot:activator="{ on, attrs }">
      <a
        v-bind="attrs"
        v-on="on"
        class="btn-blue-1 text-decoration-none d-table ms-auto text-center white--text mt-1"
        ><i class="fas fa-plus me-1"></i> Add Package
      </a>
    </template>
    <v-card class="pa-4">
      <v-card-title class="font-weight-bold">Add New Package</v-card-title>
      <v-form v-model="valid" ref="addProduct" @submit.prevent="submit" class="pa-4">
        <v-text-field label="Name" :rules="required" outlined placeholder="$50" persistent-placeholder
          class="rounded-lg mt-5" v-model="body.name"></v-text-field>
        <v-text-field label="Description" outlined persistent-placeholder class="rounded-lg mt-5"
          v-model="body.description"></v-text-field>

        <v-select v-model="body.value" :items="[
          { text: '0.40gm', value: 0.40 },
          { text: '0.90gm', value: 0.90 },
          { text: '3.2gm', value: 3.2 },
          { text: '6.3gm', value: 6.3 }
        ]" item-text="text" item-value="value" label="Select Value" outlined suffix="gm"
          :rules="[v => !!v || 'Value is required']" />


        <!-- <v-text-field v-model.number="body.value" class="rounded-lg" label="Value" persistent-placeholder suffix="gm"
          placeholder="10" rows="5" :rules="required" outlined></v-text-field> -->

        <v-text-field v-model.number="body.amount" class="rounded-lg" label="Amount" persistent-placeholder
          placeholder="10" rows="5" :rules="required" outlined></v-text-field>
        <v-btn depressed x-large rounded class="rounded-lg" block color="primary" :loading="loading"
          type="'submit">submit</v-btn>
      </v-form>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  props: {
    id: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      loading: false,
      dialog: false,
      valid: false,
      required: [(v) => !!v || "Required"],
      body: {
        name: "",
        description: "",
        value: undefined,
        amount: undefined,
      },
    };
  },
  methods: {
    submit() {
      this.$refs.addProduct.validate();
      if (!this.valid) return;
      this.body.product = this.id;
      this.body.value = this.body.value
      // this.body.value = this.body.value / 1000;
      this.loading = true;
      this.$axios({
        url: `/api/v1/product-packages`,
        method: "post",
        data: this.body,
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.dialog = false;
            this.$emit("update");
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
