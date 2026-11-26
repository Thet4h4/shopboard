export default ($axios) => ({
  getProducts(params = {}) {
    const endpoint = params.q ? '/products/search' : '/products'

    return $axios.$get(endpoint, { params })
  },

  addProduct(product) {
    return $axios.$post('/products/add', product)
  },
})
