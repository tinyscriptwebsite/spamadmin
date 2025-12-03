import { defineStore } from "pinia";

export const usePageStore = defineStore("page", {
  state: () => ({
    title: "Dashboard",
  }),

  actions: {
    updateTitle(value) {
      this.title = value;
    },
  },
});

