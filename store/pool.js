export const state = () => ({
  interval: undefined,
});

export const getters = {
  interval(state) {
    return state.interval;
  },
};

export const mutations = {
  interval(state, value) {
    state.interval = value;
  },
};
