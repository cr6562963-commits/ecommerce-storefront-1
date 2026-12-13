const BASE_URL = 'https://fakestoreapi.com'

async function request(path, signal) {
  const response = await fetch(`${BASE_URL}${path}`, { signal })

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  // The API answers an unknown product ID with an empty body
  const text = await response.text()
  return text ? JSON.parse(text) : null
}

export const getProducts = (signal) => request('/products', signal)

export const getProductById = (id, signal) => request(`/products/${id}`, signal)

export const getCategories = (signal) => request('/products/categories', signal)

export const getProductsByCategory = (category, signal) =>
  request(`/products/category/${encodeURIComponent(category)}`, signal)

export const getLimitedProducts = (limit = 5, sort = 'desc', signal) =>
  request(`/products?limit=${limit}&sort=${sort}`, signal)
