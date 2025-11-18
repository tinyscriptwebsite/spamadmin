<template>
  <v-select
    v-model.lazy="date"
    background-color="white"
    @change="onDateChange"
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
      items: [
        {
          item: {
            title: "Today",
            showDriver: true,
            value: {
              start: moment().startOf("day").toISOString(),
              end: moment().endOf("day").toISOString(),
            },
          },
        },
        {
          item: {
            title: "Yesterday",
            value: {
              start: moment().subtract(1, "day").startOf("day").toISOString(),
              end: moment().subtract(1, "day").endOf("day").toISOString(),
            },
          },
        },
        {
          item: {
            title: "This Month",
            value: {
              start: moment().startOf("month").toISOString(),
              end: moment().endOf("month").toISOString(),
            },
          },
        },
        {
          item: {
            title: "Last Week",
            value: {
              start: moment().subtract(7, "days").startOf("day").toISOString(),
              end: moment().endOf("day").toISOString(),
            },
          },
        },
        {
          item: {
            title: "Last 30 Days",
            value: {
              start: moment().subtract(30, "days").startOf("day").toISOString(),
              end: moment().endOf("day").toISOString(),
            },
          },
        },
        {
          item: {
            title: "Last Month",
            value: {
              start: moment()
                .subtract(1, "month")
                .startOf("month")
                .toISOString(),
              end: moment().subtract(1, "month").endOf("month").toISOString(),
            },
          },
        },
        {
          item: {
            title: "Last 3 Months",
            value: {
              start: moment()
                .subtract(3, "months")
                .startOf("month")
                .toISOString(),
              end: moment().subtract(1, "months").endOf("month").toISOString(),
            },
          },
        },
      ],
      date: null, // initialize later
      active: "", // initialize later
      modal: false,
      customRange: [],
    };
  },
  created() {
    // Set default item
    const defaultItem =
      this.items[this.defaultItem]?.item || this.items[0].item;
    this.setDateSelection(defaultItem);
  },
  methods: {
    onDateChange(newVal) {
      if (newVal) {
        this.setDateSelection(newVal);
      }
    },

    setDateSelection(selectedItem) {
      this.date = selectedItem;
      this.active = selectedItem.title;

      this.$emit("update", {
        start: selectedItem.value.start,
        end: selectedItem.value.end,
        showDriver: selectedItem.showDriver,
      });
    },
    saveAndSubmit() {
      this.$refs.dialog.save(this.customRange);
      let start = moment(this.customRange[0]).startOf("day").toISOString();
      let end = moment(this.customRange[1]).endOf("day").toISOString();
      this.$emit("update", {
        start: start,
        end: end,
      });
      this.active = "Custom Range";
    },
  },
};
</script>
