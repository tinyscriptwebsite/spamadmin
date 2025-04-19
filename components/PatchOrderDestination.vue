<template>
  <v-card flat width="100%" class="di-text-2 mt-1">
    <p v-if="!show" class="d-flex align-items-start w-100 oi-cl-loc">
      <span>{{ currentPostalCode }}</span>
      <a @click="show = !show" class="ms-auto me-0 d-inline"
        ><i class="fas fa-pencil"></i
      ></a>
    </p>
    <div v-else class="d-flex align-center justify-space-between my-2">
      <auto-complete-postal-code
        id="address"
        :defaultValue="currentPostalCode"
        placeholder="Please enter new postal code for delivery."
        @update="
          (e) => {
            body.postalCode = e.name;
            body.address = e.address;
            body.destinationLocation = e.location;
          }
        "
      />
      <v-btn
        :disabled="!body.postalCode"
        :loading="loading"
        @click="saveData"
        class="green white--text rounded-lg mx-1"
        depressed
      >
        <i class="fas fa-check"></i>
      </v-btn>
      <v-btn
        :disabled="loading"
        @click="show = !show"
        class="grey white--text rounded-lg mr-1"
        depressed
      >
        <i class="fas fa-close"></i>
      </v-btn>
    </div>
  </v-card>
</template>

<script>
export default {
  props: {
    currentPostalCode: { type: String, default: "" },
    id: { type: String, default: "" },
  },
  data() {
    return {
      show: false,
      loading: false,
      body: {
        postalCode: undefined,
        address: undefined,
        destinationLocation: undefined,
      },
    };
  },
  methods: {
    saveData() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/order/postal-code/${this.id}`,
        method: "patch",
        data: this.body,
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.$root.Notification.success(`Order postal code has been updated`);
            this.$emit("update");
          } else if (response.data.message)
            this.$root.Notification.error(response.data.message);
        })
        .catch((e) => {
          this.loading = false;
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
        });
    },
  },
};
</script>
