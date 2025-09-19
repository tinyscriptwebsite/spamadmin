<template>
  <v-select v-model="date" background-color="white" dense :items="items" hide-details style="max-width: min-content"
    item-text="item.title" item-value="item" outlined class="rounded-lg" :menu-props="{
      nudgeBottom: 50 + 'px',
      zIndex: 999,
      rounded: 'lg',
    }">
    <template v-slot:selection>
      <v-list-item-title>{{ active }}</v-list-item-title>
    </template>
    <template v-slot:append-item>
      <v-dialog ref="dialog" v-model="modal" :return-value.sync="customRange" persistent width="290px">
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
    </template>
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
            value: {
              start: moment.utc().startOf("day").toISOString(),
              end: moment.utc().endOf("day").toISOString(),
            },
          },
        },
        {
          item: {
            title: "Yesterday",
            value: {
              start: moment.utc().subtract(1, "day").startOf("day").toISOString(),
              end: moment.utc().subtract(1, "day").endOf("day").toISOString(),
            },
          },
        },
        {
          item: {
            title: "Last 7 Days",
            value: {
              start: moment.utc().subtract(6, "days").startOf("day").toISOString(),
              end: moment.utc().endOf("day").toISOString(),
            },
          },
        },
        {
          item: {
            title: "Last 30 Days",
            value: {
              start: moment.utc().subtract(29, "days").startOf("day").toISOString(),
              end: moment.utc().endOf("day").toISOString(),
            },
          },
        },
        {
          item: {
            title: "This Month",
            value: {
              start: moment.utc().startOf("month").toISOString(),
              end: moment.utc().endOf("month").toISOString(),
            },
          },
        },
        {
          item: {
            title: "Last Month",
            value: {
              start: moment.utc().subtract(1, "month").startOf("month").toISOString(),
              end: moment.utc().subtract(1, "month").endOf("month").toISOString(),
            },
          },
        },
      ],
    };
  },
  created() {
    this.date = this.items[this.defaultItem].item;
  },
  watch: {
    date(newVal) {
      let position = -1;
      this.items.forEach((item, index) => {
        if (item.item.title === newVal.title) position = index;
      });
      this.active = newVal.title;

      this.$emit("update", {
        start: newVal.value.start,
        end: newVal.value.end,
        position,
      });
    },
  },
  methods: {
    saveAndSubmit() {
      this.$refs.dialog.save(this.customRange);
      let start = moment.utc(this.customRange[0]).startOf("day").toISOString();
      let end = moment.utc(this.customRange[1]).endOf("day").toISOString();
      this.$emit("update", { start, end });
      this.active = "Custom Range";
    },
  },
};
</script>
