// src/TVShows.jsx
import React, { useState, useEffect } from "react";
import "./Project.css";

const TVShows = () => {
  const [shows, setShows] = useState([]);
  const [selectedShow, setSelectedShow] = useState(null);

  const backendUrl = process.env.REACT_APP_BACKEND_URL;

  useEffect(() => {
    fetch(`${backendUrl}/api/shows`) // Fetch TV shows from backend
      .then((res) => res.json())
      .then((data) => setShows(data))
      .catch((err) => console.error("Error fetching shows:", err));
  }, [backendUrl]);

  return (
    <div className="content">
      <h1>TV Shows</h1>
      {!selectedShow ? (
        <div className="movie-list">
          {shows.map((show) => (
            <div
              key={show.id}
              className="movie-card"
              onClick={() => setSelectedShow(show)}
            >
              <img src={`${backendUrl}/${show.thumbnail}`} alt={show.title} />
              <p>{show.title}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="player">
          <h2>{selectedShow.title}</h2>
          <video controls autoPlay width="100%">
            <source
              src={`${backendUrl}/${selectedShow.videoUrl}`}
              type="video/mp4"
            />
          </video>
          <br />
          <button className="login-btn" onClick={() => setSelectedShow(null)}>
            Back to TV Shows
          </button>
        </div>
      )}
    </div>
  );
};

export default TVShows;
