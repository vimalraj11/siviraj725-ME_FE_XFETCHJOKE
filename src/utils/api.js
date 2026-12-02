const JOKE_URL = 'https://official-joke-api.appspot.com/random_joke'

async function getJSON(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Request failed (${res.status})`)
  return res.json()
}

export const fetchJoke = () => getJSON(JOKE_URL)
