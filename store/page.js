export const state = () => ({
  title: "Dashboard",
});

export const mutations = {
  updateTitle(state, value) {
    state.title = value;
  },
};
