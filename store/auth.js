export const state = () => ({
  token: null,
  user: null,
})

export const mutations = {
  SET_TOKEN(state, token) {
    state.token = token
  },

  SET_USER(state, user) {
    state.user = user
  },

  CLEAR_AUTH(state) {
    state.token = null
    state.user = null
  },
}

export const actions = {
  async login({ commit }, credentials) {
    const result = await this.$axios.$post('/auth/login', credentials)

    commit('SET_TOKEN', result.accessToken)

    commit('SET_USER', {
      id: result.id,
      username: result.username,
      email: result.email,
      firstName: result.firstName,
      lastName: result.lastName,
      image: result.image,
    })

    return result
  },
  logout({ commit }) {
    commit('CLEAR_AUTH')
  },
}
