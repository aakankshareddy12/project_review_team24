// src/Movies.jsx
import React, { useState, useEffect } from "react";
import "./Project.css";

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const backendUrl = process.env.REACT_APP_BACKEND_URL;

  useEffect(() => {
    fetch(`${backendUrl}/api/movies`) // Fetch movies from backend
      .then((res) => res.json())
      .then((data) => setMovies(data))
      .catch((err) => console.error("Error fetching movies:", err));
  }, [backendUrl]);

  return (
    <div className="content">
      <h1>Movies</h1>
      {!selectedMovie ? (
        <div className="movie-list">
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="movie-card"
              onClick={() => setSelectedMovie(movie)}
            >
              <img src={`${backendUrl}/${movie.thumbnail}`} alt={movie.title} />
              <p>{movie.title}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="player">
          <h2>{selectedMovie.title}</h2>
          <video controls autoPlay width="100%">
            <source
              src={`${backendUrl}/${selectedMovie.videoUrl}`}
              type="video/mp4"
            />
          </video>
          <br />
          <button className="login-btn" onClick={() => setSelectedMovie(null)}>
            Back to Movies
          </button>
        </div>
      )}
    </div>
  );
};

export default Movies;
