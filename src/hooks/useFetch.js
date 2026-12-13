import { useEffect, useState } from 'react'

// Runs fetcher(arg, signal) and tracks loading, error and retry
export default function useFetch(fetcher, arg) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState({ key: null, data: null, error: null })
  const key = `${arg}|${attempt}`

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const data = await fetcher(arg, controller.signal)
        setResult({ key, data, error: null })
      } catch (error) {
        if (error.name !== 'AbortError') {
          setResult({ key, data: null, error })
        }
      }
    }

    load()
    return () => controller.abort()
  }, [fetcher, arg, key])

  const loading = result.key !== key

  return {
    data: loading ? null : result.data,
    error: loading ? null : result.error,
    loading,
    retry: () => setAttempt((count) => count + 1),
  }
}
