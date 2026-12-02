import { useState } from 'react'

const JOKE_API_URL = 'https://v2.jokeapi.dev/joke/Any?type=single'
const ERROR_MESSAGE = 'Could not fetch a joke. Try again.'

function App() {
  const [joke, setJoke] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchJoke = async () => {
    setJoke('')
    setError('')
    setLoading(true)

    try {
      const response = await fetch(JOKE_API_URL)
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }
      const data = await response.json()
      if (data.error || !data.joke) {
        throw new Error('Invalid joke response')
      }
      setJoke(data.joke)
    } catch {
      setError(ERROR_MESSAGE)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="app">
      <h1>Random Joke</h1>
      <p className="subtitle">Click the button to fetch a fresh one.</p>

      <button type="button" onClick={fetchJoke} disabled={loading}>
        {loading ? 'Fetching...' : 'Fetch joke'}
      </button>

      <section className="result">
        {error ? (
          <p className="error" role="alert">{error}</p>
        ) : joke ? (
          <p className="joke">{joke}</p>
        ) : (
          !loading && <p className="empty">No joke yet.</p>
        )}
      </section>
    </main>
  )
}

export default App
