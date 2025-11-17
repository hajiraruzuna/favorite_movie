import React from 'react'

export default function MovieCard({ title, genre, why }) {
  return (
    <article className="movie-card">
      <h3 className="movie-title">{title}</h3>
      <p className="movie-genre">{genre}</p>
      <p className="movie-why">{why}</p>
    </article>
  )
}