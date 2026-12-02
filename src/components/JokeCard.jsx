export default function JokeCard({ joke }) {
  return (
    <div className="joke card">
      <p className="joke-setup">{joke.setup}</p>
      <p className="joke-punchline">{joke.punchline}</p>
    </div>
  )
}
