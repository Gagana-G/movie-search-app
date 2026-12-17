# Movie Search App (React + Vite)

A simple beginner-friendly movie search app built with React. It uses the free
[OMDb API](https://www.omdbapi.com/) to search for movies, shows, and episodes.

## Project structure

```
movie-search-app/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx          # React entry point
    ├── App.jsx           # Main component (search logic + state)
    ├── App.css           # App styling
    ├── index.css         # Global base styling
    └── components/
        └── MovieCard.jsx # Displays a single movie
```

## Setup

1. **Open the folder in VS Code.**

2. **Install dependencies** (requires Node.js installed):
   ```
   npm install
   ```

3. **Get a free OMDb API key**:
   - Go to https://www.omdbapi.com/apikey.aspx
   - Choose the FREE tier, enter your email, and verify it
   - You'll receive an API key by email

4. **Add your API key**:
   - Open `src/App.jsx`
   - Replace `'your_api_key_here'` with your actual key:
     ```js
     const API_KEY = 'your_actual_key_here'
     ```

5. **Run the app**:
   ```
   npm run dev
   ```
   Then open the local URL shown in the terminal (usually http://localhost:5173).

## How it works (for learning)

- `useState` keeps track of the search text, the movie results, loading state, and errors.
- `handleSearch` runs when you submit the form — it calls the OMDb API with `fetch`
  and updates state with the results.
- `MovieCard.jsx` is a small reusable component that just displays one movie's
  poster, title, and year — it receives the movie data as a **prop**.
- CSS Grid (`movie-grid` class in `App.css`) automatically arranges the movie
  cards in a responsive grid.

## Ideas to extend it (good practice exercises)

- Add a loading spinner instead of the text "Loading..."
- Click a movie card to show more details (fetch by `imdbID` using `i=` param)
- Add a "Favorites" list using `useState` + `localStorage`
- Debounce the search input so it searches automatically as you type
- Add pagination (OMDb returns 10 results per page via the `page=` param)
