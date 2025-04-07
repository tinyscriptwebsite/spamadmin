export const state = () => ({
  isEnabled: false,
});

export const getters = {
  getSocket(state) {
    return state.isEnabled;
  },
};

export const mutations = {
  setSocket(state, value) {
    state.isEnabled = value;
  },
};
