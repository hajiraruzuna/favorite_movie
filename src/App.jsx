import React from 'react'
import MovieCard from './components/MovieCard'

const movies = [
  {
    id: 1,
    title: "Inception",
    genre: "Sci-Fi / Thriller",
    why: "Layered storytelling, clever concept about dreams, and incredible Hans Zimmer score. Every watch reveals new details."
  },
  {
    id: 2,
    title: "The Shawshank Redemption",
    genre: "Drama",
    why: "A powerful story of hope and friendship with outstanding performances and an unforgettable ending."
  },
  {
    id: 3,
    title: "The Grand Budapest Hotel",
    genre: "Comedy / Drama",
    why: "Wes Anderson's precise visual style, quirky characters, and warm melancholic humor make this film rewatchable."
  },
  {
    id: 4,
    title: "Mad Max: Fury Road",
    genre: "Action",
    why: "Relentless, beautifully choreographed action sequences and strong visual storytelling — pure cinematic adrenaline."
  }
]

export default function App() {
  return (
    <div className="container">
      <header className="header">
        <h1>My Favorite Movies</h1>
        <p className="tagline">Movies That Inspired Me</p>
      </header>

      <section className="intro">
        <p>I love movies because they transport me to different worlds, let me feel new emotions, and inspire curiosity. I enjoy a mix of thoughtful dramas, inventive sci-fi, sharp comedies, and high-energy action. Watching films is my way to relax and learn about storytelling craft.</p>
      </section>

      <section className="movies-section">
        <h2>Movies List</h2>
        <div className="movies-grid">
          {movies.map(m => (
            <MovieCard key={m.id} title={m.title} genre={m.genre} why={m.why} />
          ))}
        </div>
      </section>

      <section className="preferences">
        <h2>My Movie Preferences</h2>
        <ul>
          <li><strong>Favorite genres:</strong> Sci-Fi, Drama, Action, Comedy</li>
          <li><strong>Favorite director/actor:</strong> Christopher Nolan / Morgan Freeman</li>
          <li><strong>How often I watch:</strong> Weekly movie nights (and occasional weekend binges)</li>
        </ul>
      </section>

      <footer className="footer">
        <p>Built with React + Vite • Good luck grading 😊</p>
      </footer>
    </div>
  )
}