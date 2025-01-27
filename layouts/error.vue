<template>
  <v-app dark>
    <v-container class="ma-10">
      <v-card flat outlined rounded="xl" class="pa-4">
        <v-card-title v-if="error.statusCode === 404">
          {{ pageNotFound }}
        </v-card-title>
        <v-card-title v-else>
          {{ otherError }}
        </v-card-title>
        <v-card-text>{{ error }}</v-card-text>
        <v-btn outlined depressed to="/"> Login </v-btn>
      </v-card>
    </v-container>
  </v-app>
</template>

<script>
export default {
  name: "EmptyLayout",
  layout: "empty",
  props: {
    error: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      pageNotFound: "404 Not Found",
      otherError: "An error occurred",
    };
  },
  head() {
    const title = this.error.statusCode === 404 ? this.pageNotFound : this.otherError;
    return {
      title,
    };
  },
};
</script>

<style scoped>
h1 {
  font-size: 20px;
}
</style>
