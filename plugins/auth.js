export default ({ store }) => {
  const token = localStorage.getItem('auth_token')

  if (token) {
    store.commit('auth/SET_TOKEN', token)
  }

  store.subscribe((mutation, state) => {
    if (mutation.type === 'auth/SET_TOKEN') {
      localStorage.setItem('auth_token', state.auth.token)
    }

    if (mutation.type === 'auth/CLEAR_AUTH') {
      localStorage.removeItem('auth_token')
    }
  })
}
