import React from 'react'

// This component just displays one movie's poster, title and year.
// It receives the "movie" data as a prop from App.jsx
function MovieCard({ movie }) {
  const fallbackPoster = 'https://via.placeholder.com/300x445?text=No+Poster'

  return (
    <div className="movie-card">
      <img
        src={movie.Poster !== 'N/A' ? movie.Poster : fallbackPoster}
        alt={movie.Title}
        className="movie-poster"
      />
      <div className="movie-info">
        <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>
        <span className="movie-type">{movie.Type}</span>
      </div>
    </div>
  )
}

export default MovieCard
