import createProductsApi from '~/api/products'

export const state = () => ({
  products: [],
  total: 0,
  limit: 10,
  skip: 0,
  loading: false,
  error: null,
})

export const mutations = {
  SET_PRODUCTS(state, products) {
    state.products = products
  },

  SET_TOTAL(state, total) {
    state.total = total
  },

  SET_PAGINATION(state, { limit, skip }) {
    state.limit = limit
    state.skip = skip
  },

  SET_LOADING(state, loading) {
    state.loading = loading
  },

  SET_ERROR(state, error) {
    state.error = error
  },
}

export const actions = {
  async fetchProducts({ commit }, params = {}) {
    commit('SET_LOADING', true)
    commit('SET_ERROR', null)

    try {
      const api = createProductsApi(this.$axios)
      const result = await api.getProducts(params)

      commit('SET_PRODUCTS', result.products)
      commit('SET_TOTAL', result.total)
      commit('SET_PAGINATION', {
        limit: result.limit,
        skip: result.skip,
      })
    } catch (error) {
      const message =
        error.response && error.response.data && error.response.data.message
          ? error.response.data.message
          : 'Unable to load products. Please try again.'

      commit('SET_ERROR', message)
    } finally {
      commit('SET_LOADING', false)
    }
  },
}
