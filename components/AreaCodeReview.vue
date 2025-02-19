<template>
  <v-dialog v-model="dialog">
    <template v-slot:activator="{ on, attrs }">
      <a v-bind="attrs" v-on="on" class="list-action-1" title="View Area Codes"
        ><i class="fas fa-eye"></i
      ></a>
    </template>
    <v-card rounded="xl" class="pa-4">
      <div class="charts-header mb-3">
        <p class="charts-title-1">Area Codes</p>
        <a title="Close" @click="dialog = false"><i class="fas fa-times"></i></a>
      </div>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17748.74075899378!2d-79.04629805833538!3d43.85254678304749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4dfecc0aa0f87%3A0x6e93cc9a0ae1208a!2sCanada%20Computers%20%26%20Electronics!5e0!3m2!1sen!2sin!4v1736769448030!5m2!1sen!2sin"
        width="600"
        height="300"
        style="border: 0"
        allowfullscreen=""
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        class="w-100 rounded-2 mb-3"
      ></iframe>
      <p class="opacity-50 fw-semibold mb-2">Area Codes</p>
      <p class="fw-medium mb-1 text-uppercase" v-for="item in area" :key="item">
        {{ item }}
      </p>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  props: {
    area: {
      type: Array,
      default() {
        return [];
      },
    },
  },
  data() {
    return {
      dialog: false,
    };
  },
};
</script>

<style></style>
