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
    <template v-slot:append-item>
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
              start: moment().startOf("day").toISOString(),
              end: moment().endOf("day").toISOString(),
            },
            Flag: "T"
          },
        },
        {
          item: {
            title: "Yesterday",
            value: {
              start: moment().subtract(1, "day").startOf("day").toISOString(),
              end: moment().subtract(1, "day").endOf("day").toISOString(),
            },
            Flag: "Y"
          },
        },
        {
          item: {
            title: "Last 7 Days",
            value: {
              start: moment().subtract(6, "days").startOf("day").toISOString(),
              end: moment().endOf("day").toISOString(),
            },
            Flag: "L7"
          },
        },
        {
          item: {
            title: "Last 30 Days",
            value: {
              start: moment().subtract(29, "days").startOf("day").toISOString(),
              end: moment().endOf("day").toISOString(),
            },
            Flag: "L30"
          },
        },
        {
          item: {
            title: "This Month",
            value: {
              start: moment().startOf("month").toISOString(),
              end: moment().endOf("month").toISOString(),
            },
            Flag: "TM"
          },
        },
        {
          item: {
            title: "Last Month",
            value: {
              start: moment().subtract(1, "month").startOf("month").toISOString(),
              end: moment().subtract(1, "month").endOf("month").toISOString(),
            },
            Flag: "LM"
          },
        },
      ],
    };
  },
  created() {
    this.date = this.items[this.defaultItem].item;
  },
  // watch: {
  //   date(newVal) {
  //     let position = -1;
  //     this.items.forEach((item, index) => {
  //       if (item.item.title === newVal.title) position = index;
  //     });
  //     this.active = newVal.title;
  //     this.$emit("update", {
  //       start: newVal.value.start._d,
  //       end: newVal.value.end._d,
  //       position,
  //     });
  //   },
  // },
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
        flag: newVal.Flag || null,  // <-- include Flag here
      });
    },
  },
  methods: {
    saveAndSubmit() {
      this.$refs.dialog.save(this.customRange);
      let start = moment(this.customRange[0]).startOf("day").toISOString();
      let end = moment(this.customRange[1]).endOf("day").toISOString();
      this.$emit("update", {
        start: start,
        end: end,
        flag: "",  // custom flag for custom range
      });
      this.active = "Custom Range";
    },

    // saveAndSubmit() {
    //   this.$refs.dialog.save(this.customRange);
    //   let start = moment(this.customRange[0]).startOf("day");
    //   let end = moment(this.customRange[1]).endOf("day");
    //   this.$emit("update", {
    //     start: start._d,
    //     end: end._d,
    //   });
    //   this.active = "Custom Range";
    // },
  },
};
</script>
