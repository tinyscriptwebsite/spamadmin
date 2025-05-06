<template>
  <v-select
    v-model="date"
    background-color="white"
    dense
    :items="items"
    hide-details
    style="max-width: min-content"
    item-text="item.title"
    item-value="item"
    outlined
    class="rounded-lg"
    :menu-props="{
      nudgeBottom: 50 + 'px',
      zIndex: 999,
      rounded: 'lg',
    }"
  >
    <template v-slot:selection>
      <v-list-item-title>{{ active }}</v-list-item-title>
    </template>
    <!-- <template v-slot:append-item>
      <v-dialog
        ref="dialog"
        v-model="modal"
        :return-value.sync="customRange"
        persistent
        width="290px"
      >
        <template v-slot:activator="{ on, attrs }">
          <v-list-item v-bind="attrs" v-on="on">
            <v-list-item-content>
              <v-list-item-title>Custom Range</v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </template>
        <v-date-picker range v-model="customRange" scrollable>
          <v-spacer></v-spacer>
          <v-btn text color="primary" @click="modal = false"> Cancel </v-btn>
          <v-btn text color="primary" @click="saveAndSubmit"> OK </v-btn>
        </v-date-picker>
      </v-dialog>
    </template> -->
  </v-select>
</template>

<script>
import moment from "moment";

export default {
  props: {
    defaultItem: {
      type: Number,
      default: 4,
    },
    keyName: {
      type: String,
      default: "datePickerMap",
    },
  },
  data() {
    return {
      date: undefined,
      modal: false,
      active: "",
      customRange: [],
      items: [
        {
          item: {
            title: "Today",
            showDriver: true,
            value: {
              start: moment().startOf("day"),
              end: moment().endOf("day"),
            },
          },
        },
        {
          item: {
            title: "Yesterday",
            showDriver: false,
            value: {
              start: moment().subtract(1, "day").startOf("day"),
              end: moment().subtract(1, "day").endOf("day"),
            },
          },
        },
        {
          item: {
            title: "Last Week",
            value: {
              start: moment().subtract(6, "days").startOf("day"),
              end: moment().endOf("day"),
            },
          },
        },
        {
          item: {
            title: "Last 30 Days",
            value: {
              start: moment().subtract(29, "days").startOf("day"),
              end: moment().endOf("day"),
            },
          },
        },
        {
          item: {
            title: "Last Month",
            value: {
              start: moment().subtract(1, "month").startOf("month"),
              end: moment().subtract(1, "month").endOf("month"),
            },
          },
        },
        {
          item: {
            title: "Last 3 Months",
            value: {
              start: moment().subtract(3, "month").startOf("month"),
              end: moment().subtract(1, "month").endOf("month"),
            },
          },
        },
      ],
    };
  },
  created() {
    let value = localStorage.getItem(this.keyName);
    console.log(value);
    this.date = this.items[value ? value : this.defaultItem].item;
  },
  watch: {
    date(newVal) { 
      let ind;
      this.items.map((p, index) => {
        if (p.item.title === newVal.title) ind = index;
      });
      if (ind != undefined) localStorage.setItem(this.keyName, ind);
      this.active = newVal.title;
      this.$emit("update", {
        start: newVal.value.start._d,
        end: newVal.value.end._d,
        showDriver: newVal.showDriver,
      });
    },
  },
  methods: {
    saveAndSubmit() {
      this.$refs.dialog.save(this.customRange);
      let start = moment(this.customRange[0]).startOf("day");
      let end = moment(this.customRange[1]).endOf("day");
      this.$emit("update", {
        start: start._d,
        end: end._d,
      });
      this.active = "Custom Range";
    },
  },
};
</script>
