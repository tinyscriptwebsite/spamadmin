import { defineStore } from "pinia";

export const usePoolStore = defineStore("pool", {
  state: () => ({
    interval: undefined,
  }),

  getters: {
    getInterval: (state) => state.interval,
  },

  actions: {
    setInterval(value) {
      this.interval = value;
    },
  },
});

