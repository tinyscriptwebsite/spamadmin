<template>
  <v-card
    flat
    class="pa-1 d-flex align-center justify-center"
    rounded="0"
    max-height="100"
  >
    <v-progress-circular indeterminate />
    <p class="mx-5">{{ text }}</p>
  </v-card>
</template>

<script>
export default {
  props: {
    text: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      dialog: false,
      loading: false,
    };
  },
  mounted() {
    this.dialog = true;
  },
};
</script>
