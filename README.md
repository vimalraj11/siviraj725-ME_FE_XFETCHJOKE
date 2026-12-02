# XFetchJoke

React + Vite app that fetches a random joke and shows its setup and punchline.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## How it works

- Jokes come from `https://official-joke-api.appspot.com/random_joke` (`src/utils/api.js`).
- The page starts with "No joke yet."
- While a request is running the button shows "Fetching..." and is disabled.
- If the request fails it shows "Could not fetch a joke. Try again." with a "Try again" button.

## Deploy (Vercel)

```bash
npx vercel --prod
```
