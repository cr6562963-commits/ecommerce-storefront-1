import useFetch from './useFetch'
import { getProducts, getProductsByCategory } from '../services/api'

const fetchProducts = (category, signal) =>
  category === 'all' ? getProducts(signal) : getProductsByCategory(category, signal)

export default function useProducts(category) {
  const { data, ...state } = useFetch(fetchProducts, category)
  return { products: data ?? [], ...state }
}
