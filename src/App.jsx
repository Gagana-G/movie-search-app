import React, { useState } from 'react'
import MovieCard from './components/MovieCard.jsx'
import './App.css'

// Get a free API key from https://www.omdbapi.com/apikey.aspx
// Then paste it below in place of "your_api_key_here"
const API_KEY = 'your_api_key_here'
const BASE_URL = 'https://www.omdbapi.com/'

function App() {
  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [hasSearched, setHasSearched] = useState(false)

  // Runs when the user submits the search form
  const handleSearch = async (e) => {
    e.preventDefault()

    if (!query.trim()) return

    setLoading(true)
    setError('')
    setHasSearched(true)

    try {
      const response = await fetch(
        `${BASE_URL}?s=${encodeURIComponent(query)}&apikey=${API_KEY}`
      )
      const data = await response.json()

      if (data.Response === 'True') {
        setMovies(data.Search)
      } else {
        setMovies([])
        setError(data.Error || 'No movies found.')
      }
    } catch (err) {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎬 Movie Search</h1>
        <p>Search for any movie, show, or episode</p>
      </header>

      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="e.g. Inception, Friends, Batman..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <main className="results">
        {loading && <p className="status-message">Loading...</p>}

        {!loading && error && <p className="status-message">{error}</p>}

        {!loading && !error && !hasSearched && (
          <p className="status-message">Start by searching for a movie above 👆</p>
        )}

        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      </main>
    </div>
  )
}

export default App
