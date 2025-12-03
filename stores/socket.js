import { defineStore } from "pinia";

export const useSocketStore = defineStore("socket", {
  state: () => ({
    isEnabled: false,
  }),

  getters: {
    getSocket: (state) => state.isEnabled,
  },

  actions: {
    setSocket(value) {
      this.isEnabled = value;
    },
  },
});

