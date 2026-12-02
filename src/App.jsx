import { useState } from 'react'

const JOKE_API_URL = 'https://official-joke-api.appspot.com/random_joke'
const ERROR_MESSAGE = 'Could not fetch a joke. Try again.'

function App() {
  const [joke, setJoke] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchJoke = async () => {
    setJoke(null)
    setError('')
    setLoading(true)

    try {
      const response = await fetch(JOKE_API_URL)
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }
      const data = await response.json()
      if (!data.setup || !data.punchline) {
        throw new Error('Invalid joke response')
      }
      setJoke(data)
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
          <div className="error" role="alert">
            <p>{error}</p>
            <button type="button" className="retry" onClick={fetchJoke}>
              Try again
            </button>
          </div>
        ) : joke ? (
          <div className="joke">
            <p className="setup">{joke.setup}</p>
            <p className="punchline">{joke.punchline}</p>
          </div>
        ) : (
          !loading && <p className="empty">No joke yet.</p>
        )}
      </section>
    </main>
  )
}

export default App
