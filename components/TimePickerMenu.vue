<template>
  <v-menu
    v-model="menuOpen"
    ref="menuRef"
    :close-on-content-click="false"
    :return-value.sync="currentValue"
    transition="scale-transition"
    offset-y
    max-width="290px"
    min-width="290px"
  >
    <template v-slot:activator="{ on, attrs }">
      <v-text-field
        v-model="currentValue"
        :label="label"
        outlined
        dense
        class="rounded-lg mt-2"
        placeholder="Please select"
        persistent-placeholder
        readonly
        v-bind="attrs"
        v-on="on"
        :error="isTimeError"
        :error-messages="
          isTimeError ? 'Invalid time format (must be 00:00 to 23:59)' : ''
        "
        @input="validateTime"
      >
      </v-text-field>
    </template>
    <v-time-picker
      v-model="currentValue"
      full-width
      format="24hr"
    ></v-time-picker>
  </v-menu>
</template>

<script>
export default {
  name: "TimePickerMenu",
  props: {
    day: {
      type: String,
      required: true,
    },
    label: {
      type: String,
      default: "",
    },
    payload: {
      type: Object,
      required: true,
    },
    field: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      menuOpen: false,
    };
  },
  computed: {
    currentValue: {
      get() {
        return this.payload[this.field];
      },
      set(value) {
        this.$set(this.payload, this.field, value);
      }
    },
    isTimeError() {
      const regex = /^([01]\d|2[0-3]):([0-5]\d)$/; // 24hr format
      return this.currentValue && !regex.test(this.currentValue);
    },
  },
  watch: {
    menuOpen(newVal, oldVal) {
      if (oldVal === true && newVal === false) {
        // menu just closed → save value
        this.$refs.menuRef.save(this.currentValue);
      }
    },
    currentValue(newVal, oldVal) {
      console.log(`TimePickerMenu ${this.day} ${this.field}:`, oldVal, '->', newVal);
      console.log('Payload after change:', this.payload);
    },
  },
  methods: {
    validateTime() {
      // You can add extra validation logic here if needed
      return this.isTimeError;
    },
  },
};
</script>
