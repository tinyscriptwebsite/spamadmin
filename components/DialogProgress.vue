<template>
  <v-card
    flat
    class="pa-1 d-flex align-center justify-center"
    rounded="0"
    max-height="100"
  >
    <v-progress-circular indeterminate />
  </v-card>
</template>

<script>
export default {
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
