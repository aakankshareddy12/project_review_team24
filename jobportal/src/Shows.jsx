import React, { useState, useEffect } from "react";
import "./Project.css";

const Shows = () => {
  const [shows, setShows] = useState([]);
  const [selectedShow, setSelectedShow] = useState(null);

  const backendUrl = process.env.REACT_APP_BACKEND_URL;

  useEffect(() => {
    // Fetch shows from backend
    fetch(`${backendUrl}/api/shows`)
      .then((res) => res.json())
      .then((data) => setShows(data))
      .catch((err) => console.error("Error fetching shows:", err));
  }, [backendUrl]);

  if (selectedShow) {
    return (
      <div className="player">
        <h2>{selectedShow.title}</h2>
        <video width="100%" controls autoPlay>
          <source src={`${backendUrl}/${selectedShow.videoUrl}`} type="video/mp4" />
        </video>
        <br />
        <button className="login-btn" onClick={() => setSelectedShow(null)}>
          Back to Shows
        </button>
      </div>
    );
  }

  return (
    <div className="content">
      <h1>TV Shows</h1>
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
    </div>
  );
};

export default Shows;
