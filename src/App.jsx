import { useState } from 'react'
import JokeCard from './components/JokeCard.jsx'
import { fetchJoke } from './utils/api.js'

export default function App() {
  const [joke, setJoke] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Clear the old result first so only the latest joke or error is shown.
  const getJoke = () => {
    setJoke(null)
    setError('')
    setLoading(true)
    fetchJoke()
      .then((data) => {
        if (!data?.setup || !data?.punchline) throw new Error('Invalid joke')
        setJoke(data)
      })
      .catch(() => setError('Could not fetch a joke. Try again.'))
      .finally(() => setLoading(false))
  }

  return (
    <main className="app">
      <h1 className="title">Random Joke</h1>
      <p className="muted">Click the button to fetch a fresh one.</p>

      <button type="button" className="btn btn-primary" onClick={getJoke} disabled={loading}>
        {loading ? 'Fetching...' : 'Fetch joke'}
      </button>

      <section className="result">
        {error && (
          <div className="alert" role="alert">
            <span>{error}</span>{' '}
            <button type="button" className="btn btn-outline" onClick={getJoke}>
              Try again
            </button>
          </div>
        )}

        {joke && <JokeCard joke={joke} />}

        {!loading && !error && !joke && <p className="empty">No joke yet.</p>}
      </section>
    </main>
  )
}
