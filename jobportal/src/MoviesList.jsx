// src/MoviesList.jsx
import React, { useState, useEffect } from "react";
import "./Project.css";

const MoviesList = ({ searchQuery = "" }) => {
  const [allMedia, setAllMedia] = useState([]);
  const [selectedMedia, setSelectedMedia] = useState(null);

  const backendUrl = process.env.REACT_APP_BACKEND_URL;

  useEffect(() => {
    fetch(`${backendUrl}/api/media`) // Combined movies + shows endpoint
      .then((res) => res.json())
      .then((data) => setAllMedia(data))
      .catch((err) => console.error("Error fetching media:", err));
  }, [backendUrl]);

  const filtered = searchQuery
    ? allMedia.filter((item) =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : allMedia;

  if (selectedMedia) {
    return (
      <div className="player">
        <h2>{selectedMedia.title}</h2>
        <video width="100%" height="auto" controls autoPlay>
          <source
            src={`${backendUrl}/${selectedMedia.videoUrl}`}
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
        <br />
        <button className="login-btn" onClick={() => setSelectedMedia(null)}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="content">
      {filtered.length === 0 ? (
        <h2 style={{ textAlign: "center", marginTop: "40px" }}>
          No results found.
        </h2>
      ) : (
        <>
          <h1>StreamNova Picks</h1>
          <p>Watch movies and shows in HD, exclusively on StreamNova</p>

          <div className="movie-list">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="movie-card"
                onClick={() => setSelectedMedia(item)}
              >
                <img
                  src={`${backendUrl}/${item.thumbnail}`}
                  alt={item.title}
                />
                <p>{item.title}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default MoviesList;
